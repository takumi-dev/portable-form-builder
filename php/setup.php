<?php
declare(strict_types=1);
require __DIR__ . '/common.php';
$nonce = bin2hex(random_bytes(18));
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-$nonce'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
$p = project();
// Keep server-rendered HTML language attributes on a finite allowlist.
$lang = $p['setupLang'] ?? $p['lang'] ?? 'en';
if (!in_array($lang, ['en','ja','zh-Hans','zh-Hant','ko','es','fr','de','pt-BR'], true)) $lang = 'en';
$missing = [
    'en'=>'Enable the missing features in your hosting panel.',
    'ja'=>'サーバーの管理画面で不足している機能を有効にしてください。',
    'zh-Hans'=>'请在主机管理面板中启用缺少的功能。',
    'zh-Hant'=>'請在主機管理面板中啟用缺少的功能。',
    'ko'=>'호스팅 관리 화면에서 부족한 기능을 활성화하세요.',
    'es'=>'Activa las funciones que faltan en el panel de alojamiento.',
    'fr'=>'Activez les fonctions manquantes dans le panneau de votre hébergement.',
    'de'=>'Aktivieren Sie die fehlenden Funktionen in Ihrem Hosting-Kontrollpanel.',
    'pt-BR'=>'Ative os recursos ausentes no painel de hospedagem.'
];
$checks = [
    'PHP 8.2+'=>PHP_VERSION_ID >= 80200, 'HTTPS'=>secure(), 'mbstring'=>extension_loaded('mbstring'),
    'fileinfo'=>extension_loaded('fileinfo'), 'session'=>extension_loaded('session')
];
if (in_array(false, $checks, true)) {
    http_response_code(503);
    header('Content-Type: text/html; charset=utf-8');
    echo '<!doctype html><html lang="'.$lang.'"><meta charset="utf-8"><h1>Portable Form</h1><p>'.$missing[$lang].'</p>';
    foreach ($checks as $name=>$ok) echo '<p>'.($ok?'✓ ':'× ').$name.'</p>';
    exit;
}
$dir = storage();
if (file_exists($dir . '/config.json')) { http_response_code(404); exit; }
startSession($p);
$_SESSION['setup'] ??= bin2hex(random_bytes(24));
function result(string $code, int $status=200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    exit(json_encode(['status'=>$code]));
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['setup'], post('csrf')) || !hash_equals($p['digest'], hash('sha256', post('key')))) {
        result('auth',403);
    }
    $lock = acquire($dir . '/setup.lock');
    if (file_exists($dir . '/config.json')) result('locked',409);
    $action = post('action');
    if (!in_array($action,['test','save'],true)) result('invalid',422);
    try {
        $cfg = mailSettings($p, $action === 'test');
    } catch (InvalidArgumentException $e) {
        result($e->getMessage(),422);
    }
    if ($action === 'test') {
        if (time() < ($_SESSION['nextTest'] ?? 0)) result('wait',429);
        $_SESSION['nextTest'] = time() + 15;
        try {
            notify($cfg, $cfg['to'], 'Portable - delivery test',
                "Test from Portable. No form data is included.\nフォームの送信テストです。入力データは含まれていません。");
            result('sent');
        } catch (Throwable $e) {
            result($cfg['transport'] === 'smtp' ? 'smtpFailed' : 'localFailed',502);
        }
    }
    if (post('private') !== 'yes') result('private',422);
    foreach (['storage','site','secret','webhook'] as $name) $cfg[$name] = post($name);
    if (!in_array($cfg['storage'], ['none','csv','sqlite','mysql'], true)) result('invalid',422);
    if ((bool)$cfg['site'] !== (bool)$cfg['secret']) result('turnstile',422);
    if (($cfg['site'] || $cfg['webhook']) && !extension_loaded('curl')) result('curl',422);
    if ($cfg['webhook'] && !preg_match('~^https://[a-zA-Z0-9.-]+(/[^\s\\\\]*)?$~D', $cfg['webhook'])) result('webhook',422);
    foreach (['dbhost','dbname','dbuser','dbpass'] as $name) $cfg[$name] = $cfg['storage'] === 'mysql' ? post($name) : '';
    if ($cfg['storage'] === 'mysql' && (!preg_match('/^[a-z0-9.-]+$/iD', $cfg['dbhost']) || !preg_match('/^[a-z0-9_]+$/iD', $cfg['dbname']))) result('database',422);
    if (in_array($cfg['storage'], ['mysql','sqlite'], true)) {
        try { database($cfg,$dir); } catch (Throwable $e) { result('database',422); }
    }
    atomic($dir . '/config.json', json_encode($cfg, JSON_THROW_ON_ERROR));
    unset($_SESSION['setup'], $_SESSION['nextTest']);
    result('locked');
}
header('Content-Type: text/html; charset=utf-8');
$view = <<<'PORTABLE_SETUP'
<!-- SETUP_VIEW -->
PORTABLE_SETUP;
echo strtr($view, ['__CSRF__'=>$_SESSION['setup'], '__NONCE__'=>$nonce,'__LANG__'=>$lang]);
