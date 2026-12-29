<?php
declare(strict_types=1);
require __DIR__ . '/common.php';
require __DIR__ . '/validate.php';
header('Content-Type: application/json; charset=utf-8');
$p = project();
startSession($p);
$dir = storage();
ensure(is_file($dir . '/config.json'), 503);
$cfg = json_decode(file_get_contents($dir . '/config.json'),true,512,JSON_THROW_ON_ERROR);
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $token = bin2hex(random_bytes(32));
    $_SESSION['tokens'] = array_slice($_SESSION['tokens'] ?? [],-19,null,true);
    $_SESSION['tokens'][$token] = time() + 3600;
    exit(json_encode(['token'=>$token,'site'=>$cfg['site']]));
}
ensure($_SERVER['REQUEST_METHOD'] === 'POST',405);
ensure(($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') === 'same-origin',403);
$token = post('_token');
ensure(post('website_check') === '',403);
ensure(($_SESSION['tokens'][$token] ?? 0) > time(),403,'session');
throttle($dir);
$now = (new DateTimeImmutable('now',new DateTimeZone('Asia/Tokyo')))->format('Y-m-d\TH:i');
ensure((!$p['start'] || $p['start'] <= $now) && (!$p['end'] || $p['end'] > $now),403,'closed');
[$values,$labels,$files,$reply] = answers($p);
if ($cfg['secret']) {
    $check = json_decode(sendHttp('https://challenges.cloudflare.com/turnstile/v0/siteverify',
        ['secret'=>$cfg['secret'],'response'=>post('_challenge')],false),true);
    ensure(($check['success'] ?? false) === true,403,'challenge');
}
$receipt = hash('sha256', $token);
$lock = acquire($dir . '/submit.lock');
$countFile = $dir . '/count';
$count = is_file($countFile) ? (int)file_get_contents($countFile) : 0;
ensure(!$p['limit'] || $count < $p['limit'],409,'full');
unset($_SESSION['tokens'][$token]);
session_write_close();
$lines = $vars = [];
foreach ($values as $id=>$value) {
    $lines[] = $labels[$id] . ': ' . $value;
    $vars['{{'.$id.'}}'] = $value;
}
$vars['{{answers}}'] = implode("\n", $lines);
$storage = $cfg['storage'];
if ($storage !== 'none') {
    foreach ($files as $name=>$data) atomic($dir . '/' . $receipt . '-' . $name,$data);
    if ($storage === 'csv') {
        $path = $dir . '/responses-' . $p['key'] . '.csv';
        $csv = fopen($path,'ab');
        ensure((bool)$csv,503);
        $ids = array_column($p['fields'],'id');
        if (!filesize($path)) ensure(fputcsv($csv,['receipt','created',...$ids],',','"','') !== false,503);
        $row = [$receipt,$now];
        foreach ($ids as $id) {
            $value = $values[$id] ?? '';
            $row[] = preg_match('/^\s*[=+@-]|^[\t\r\n]/u',$value) ? "'".$value : $value;
        }
        ensure(fputcsv($csv,$row,',','"','') !== false && fflush($csv),503);
        fclose($csv);
    } else {
        $stmt = database($cfg,$dir)->prepare('INSERT INTO portable_answers (receipt,created,answers) VALUES (?,?,?)');
        $stmt->execute([$receipt,$now,json_encode($values,JSON_THROW_ON_ERROR)]);
    }
}
$deliver = static function () use ($cfg,$p,$values,$vars,$files,$reply) {
    $to = $cfg['route'] && ($values[$cfg['route']] ?? null) === $cfg['equals'] ? $cfg['destination'] : $cfg['to'];
    notify($cfg,$to,$p['subject'],strtr($p['mail'],$vars),$files,null,!empty($cfg['replyTo']) ? $reply : '');
};
if ($storage === 'none') $deliver();
atomic($countFile,(string)($count+1));
fclose($lock);
// After durable acceptance a notification failure must not invite a second submission.
$failures = [];
if ($storage !== 'none' && $cfg['to']) {
    try { $deliver(); } catch (Throwable $e) { $failures[] = 'admin'; }
}
if ($cfg['reply'] && $reply) {
    try { notify($cfg,$reply,$p['subject'],strtr($p['reply'],$vars),[],$p['replyDesign']); } catch (Throwable $e) { $failures[] = 'reply'; }
}
if ($cfg['webhook']) {
    try { sendHttp($cfg['webhook'],['receipt'=>$receipt,'answers'=>$values]); } catch (Throwable $e) { $failures[] = 'webhook'; }
}
if ($failures) file_put_contents($dir.'/delivery.log',$receipt.' '.implode(',',$failures)."\n",FILE_APPEND|LOCK_EX);
echo '{"ok":true}';
