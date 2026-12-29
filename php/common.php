<?php
declare(strict_types=1);
use PHPMailer\PHPMailer\PHPMailer;

ini_set('display_errors', '0');
require_once __DIR__ . '/mail-config.php';
umask(0077);
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
set_exception_handler(static function (Throwable $e) {
    http_response_code(503);
    echo 'Service unavailable. Check PHP extensions and private folder permissions. / PHP拡張と非公開フォルダの書込権限を確認してください。';
});

function ensure(bool $ok, int $code = 422, string $reason = ''): void {
    if (!$ok) {
        http_response_code($code);
        exit(json_encode($reason === '' ? ['ok'=>false] : ['ok'=>false,'reason'=>$reason]));
    }
}
function secure(): bool {
    return !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
}
function project(): array {
    return require __DIR__ . '/definition.php';
}
function storage(): string {
    $root = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    ensure($root && $root !== '/' && str_starts_with(__DIR__ . '/', $root . '/'), 503);
    $parent = dirname($root);
    $suffix = '/.portable-' . substr(hash('sha256', __DIR__), 0, 24);
    // Shared hosts can serve public_html and its domain-specific subdirectories
    // as separate sites. Never put the answers in a sibling of a nested root
    // if that sibling can also be addressed through the broader public_html.
    for ($ancestor = $root; $ancestor !== '/'; $ancestor = dirname($ancestor)) {
        if (basename($ancestor) === 'public_html') $parent = dirname($ancestor);
    }
    // Fail closed rather than silently abandoning an older installation's data.
    $legacy = dirname($root) . $suffix;
    if ($parent !== dirname($root)) ensure(!file_exists($legacy) && !is_link($legacy), 503, 'storageMigration');
    $mode = fileperms($parent);
    // A different user/group must not be able to rename or replace the private directory.
    ensure($parent !== '/' && $mode !== false && !($mode & 0022), 503);
    $path = $parent . $suffix;
    ensure(!is_link($path), 503);
    if (!is_dir($path)) {
        ensure(@mkdir($path, 0700), 503);
    }
    $mode = fileperms($path);
    ensure(realpath($path) === $path && is_writable($path) && $mode !== false && ($mode & 0077) === 0, 503);
    return $path;
}
function startSession(array $p): void {
    ensure(secure(), 403);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    session_name('__Host-PF' . $p['key']);
    session_set_cookie_params(['secure'=>true, 'httponly'=>true, 'path'=>'/', 'samesite'=>'Lax']);
    ensure(session_start(), 503);
}
function post(string $key): string {
    $s = $_POST[$key] ?? '';
    ensure(is_string($s) && mb_check_encoding($s, 'UTF-8') && !str_contains($s, chr(0)));
    return $s;
}
function atomic(string $path, string $data): void {
    $tmp = $path . '.' . bin2hex(random_bytes(8));
    ensure(file_put_contents($tmp, $data) === strlen($data) && rename($tmp, $path), 503);
}
function acquire(string $path) {
    $lock = fopen($path, 'c');
    ensure($lock && flock($lock, LOCK_EX), 503);
    return $lock;
}
function throttle(string $dir): void {
    $lock = acquire($dir . '/rate.lock');
    $path = $dir . '/rates.json';
    $rates = is_file($path) ? json_decode(file_get_contents($path), true, 512, JSON_THROW_ON_ERROR) : [];
    $now = time();
    $rates = array_filter($rates, fn($r) => $r[0] > $now - 600);
    $ip = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . $dir);
    ensure(count($rates) < 10000 && ($rates[$ip][1] ?? 0) < 12, 429, 'rate');
    $rates[$ip] = [$rates[$ip][0] ?? $now, ($rates[$ip][1] ?? 0) + 1];
    atomic($path, json_encode($rates, JSON_THROW_ON_ERROR));
    fclose($lock);
}
function publicIp(string $host): string {
    if (!filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME)
        || !str_contains($host, '.') || filter_var($host, FILTER_VALIDATE_IP)) {
        throw new RuntimeException('Invalid destination');
    }
    $ip = gethostbyname($host);
    if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4 | FILTER_FLAG_GLOBAL_RANGE)) {
        throw new RuntimeException('Destination unavailable');
    }
    return $ip;
}
function sendHttp(string $url, array $payload, bool $json = true): string {
    if (!preg_match('~^https://([a-zA-Z0-9.-]+)(/[^\s\\\\]*)?$~D', $url, $m)) {
        throw new RuntimeException('Invalid URL');
    }
    $ip = publicIp($m[1]);
    $result = '';
    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_RESOLVE=>[$m[1] . ':443:' . $ip], CURLOPT_PROXY=>'',
        CURLOPT_SSL_VERIFYPEER=>true, CURLOPT_SSL_VERIFYHOST=>2,
        CURLOPT_FOLLOWLOCATION=>false, CURLOPT_CONNECTTIMEOUT=>4, CURLOPT_TIMEOUT=>8,
        CURLOPT_POST=>true, CURLOPT_POSTFIELDS=>$json ? json_encode($payload, JSON_THROW_ON_ERROR) : http_build_query($payload),
        CURLOPT_HTTPHEADER=>[$json ? 'Content-Type: application/json' : 'Content-Type: application/x-www-form-urlencoded'],
        CURLOPT_WRITEFUNCTION=>static function ($ch, $chunk) use (&$result) {
            if (strlen($result) + strlen($chunk) > 65536) return 0;
            $result .= $chunk;
            return strlen($chunk);
        }
    ]);
    if (!curl_exec($curl) || intdiv(curl_getinfo($curl, CURLINFO_RESPONSE_CODE), 100) !== 2) {
        throw new RuntimeException('Remote delivery failed');
    }
    return $result;
}
function composeMessage(array $cfg, string $to, string $subject, string $body, array $attachments = [], ?array $design = null, string $replyTo = ''): PHPMailer {
    // Earlier alpha configurations selected local mail with an empty host.
    $mode = $cfg['transport'] ?? ($cfg['host'] === '' ? 'local' : 'smtp');
    if (!in_array($mode,['local','smtp'], true) || !validAddress($cfg['from']) || !validAddress($to)
        || ($replyTo !== '' && !validAddress($replyTo))) throw new InvalidArgumentException('address');
    foreach (['Exception','SMTP','PHPMailer'] as $name) require_once __DIR__ . "/mail/$name.php";
    $mail = new PHPMailer(true);
    $mail->CharSet = 'UTF-8';
    $mail->Timeout = 10;
    if ($mode === 'smtp') {
        $port = $cfg['port'] ?? '587';
        if (!in_array($port,['587','465'],true)) throw new InvalidArgumentException('smtp');
        $mail->isSMTP();
        $mail->Host = $cfg['host'];
        $mail->SMTPOptions = ['ssl'=>['peer_name'=>$cfg['host'], 'verify_peer'=>true, 'verify_peer_name'=>true]];
        $mail->Port = (int)$port;
        $mail->SMTPSecure = $port === '465' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
        $mail->SMTPAuth = true;
        $mail->Username = $cfg['user'];
        $mail->Password = $cfg['password'];
    } else {
        $mail->isMail();
    }
    if ($replyTo !== '') $mail->addReplyTo($replyTo);
    $mail->setFrom($cfg['from']);
    $mail->addAddress($to);
    $mail->Subject = str_replace(["\r","\n"], '', $subject);
    $mail->Body = $body;
    if ($design !== null) {
        $escape = fn($s)=>htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $mail->isHTML(true);
        $mail->AltBody = $design['title'] . "\n" . $body . "\n" . $design['body'];
        $mail->Body = '<div style="font:16px/1.6 sans-serif;padding:28px;background:' . $escape($design['bg'])
            . '"><h1 style="color:' . $escape($design['color']) . '">' . $escape($design['title'])
            . '</h1><p>' . nl2br($escape($body)) . '</p><small>' . nl2br($escape($design['body'])) . '</small></div>';
    }
    foreach ($attachments as $name=>$bytes) $mail->addStringAttachment($bytes, $name);
    return $mail;
}
function notify(array $cfg, string $to, string $subject, string $body, array $attachments = [], ?array $design = null, string $replyTo = ''): void {
    $mail = composeMessage($cfg,$to,$subject,$body,$attachments,$design,$replyTo);
    // Pin the outbound connection while retaining the original TLS peer name.
    if ($mail->Mailer === 'smtp') $mail->Host = publicIp($cfg['host']);
    $mail->send();
}
function database(array $cfg, string $dir): PDO {
    $dsn = $cfg['storage'] === 'sqlite' ? 'sqlite:' . $dir . '/data.sqlite'
        : 'mysql:host=' . $cfg['dbhost'] . ';dbname=' . $cfg['dbname'] . ';charset=utf8mb4';
    $db = new PDO($dsn, $cfg['dbuser'], $cfg['dbpass'], [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
    $db->exec('CREATE TABLE IF NOT EXISTS portable_answers (receipt VARCHAR(64) PRIMARY KEY, created VARCHAR(32), answers TEXT)');
    return $db;
}
