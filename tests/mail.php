<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') exit(1);
require ($argv[1] ?? '.tmp/php') . '/common.php';
final class MailFixtureFailure extends RuntimeException {}
function verify(bool $ok, string $label): void {
    if (!$ok) throw new MailFixtureFailure($label);
}
set_exception_handler(function (Throwable $e) {
    fwrite(STDERR,'Mail fixture failed: '.($e instanceof MailFixtureFailure ? $e->getMessage() : 'line '.$e->getLine()).PHP_EOL);
    exit(1);
});
function invalidSettings(array $payload, string $error): void {
    $_POST = $payload;
    try { mailSettings(project(),false); }
    catch (InvalidArgumentException $e) { verify($e->getMessage() === $error, 'reason'); return; }
    throw new RuntimeException('Expected rejection');
}
$base = ['storage'=>'csv','transport'=>'local','to'=>'team@example.org','from'=>'form@example.org'];
$smtp = ['transport'=>'smtp','port'=>'587','host'=>'smtp.example.org','user'=>'test','password'=>bin2hex(random_bytes(8))] + $base;
$_POST = ['transport'=>'off'] + $smtp;
$off = mailSettings(project(),false);
verify($off['password']==='' && !$off['to'], 'No credentials when disabled');
invalidSettings(['storage'=>'none','transport'=>'off'],'mode');
invalidSettings(['transport'=>'other']+$base,'mode');
invalidSettings(['to'=>"demo@example.org\r\n"]+$base,'address');
invalidSettings(['reply'=>'yes']+$base,'turnstile');
invalidSettings(['route'=>'missing','destination'=>'admin@example.org']+$base,'route');
invalidSettings(['host'=>'127.0.0.1']+$smtp,'smtp');
invalidSettings(['password'=>'']+$smtp,'smtp');
invalidSettings(['port'=>'25']+$smtp,'smtp');
foreach (['587'=>'tls','465'=>'ssl'] as $port=>$encryption) {
    $_POST = ['port'=>(string)$port]+$smtp;
    $cfg = mailSettings(project(),true);
    $mail = composeMessage($cfg,$cfg['to'],'Subject','Message');
    verify($mail->Mailer==='smtp' && $mail->Port===$port && $mail->SMTPSecure===$encryption && $mail->SMTPAuth, 'SMTP mapping');
    verify($mail->SMTPOptions['ssl']['verify_peer'] && $mail->SMTPOptions['ssl']['verify_peer_name'],'TLS');
}
$_POST = ['transport'=>'local','replyTo'=>'yes']+$smtp;
$cfg = mailSettings(project(),false);
verify($cfg['host']==='' && $cfg['password']==='', 'Local credential isolation');
$msg = composeMessage($cfg,$cfg['to'],'Test','Body',[],null,'visitor@example.org');
verify($msg->Mailer==='mail' && $msg->From==='form@example.org','Local sender');
// PHPMailer 7 returns a list of address/name pairs, not an address-keyed map.
verify(array_column($msg->getReplyToAddresses(),0)===['visitor@example.org'],'Reply-To');
verify($msg->preSend() && str_contains($msg->getSentMIMEMessage(),'Reply-To: visitor@example.org')
    && !str_contains($msg->getSentMIMEMessage(),$smtp['password']), 'Message');
$reply = composeMessage($cfg,'visitor@example.org','Reply','Thanks');
verify(!$reply->getReplyToAddresses(), 'No visitor Reply-To on automatic replies');
// Only permit an exact test sink invocation. Never call the system mailer.
if (ini_get('sendmail_path') === 'php /lab/capture.php' && realpath(__DIR__.'/capture.php')==='/lab/capture.php') {
    $path = tempnam(sys_get_temp_dir(),'mail-');
    try {
        putenv('PORTABLE_TEST_SINK='.$path);
        $msg->send();
        $raw = file_get_contents($path);
        verify(str_contains($raw,'visitor@example.org') && str_contains($raw,'form@example.org') && str_contains($raw,'Body'), 'Mail handoff');
    } finally {unlink($path);}
    echo "Local test sink received a message.\n";
}
echo "Mail fixture passed. No external delivery.\n";
