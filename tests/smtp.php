<?php
declare(strict_types=1);

// Actual encrypted SMTP dialogue over container loopback. Product public-IP policy is not changed.
if(PHP_SAPI!=='cli' || !is_dir('/tmp/portable-http')) exit(1);
const LAB='/tmp/portable-http';
function verify(bool $ok,string $label):void { if(!$ok) throw new RuntimeException('SMTP fixture: '.$label); }
function expect($conn,string $pattern):string {
    $line=fgets($conn,8192);
    verify(is_string($line)&&preg_match($pattern,rtrim($line,"\r\n"))===1,'SMTP command sequence');
    return rtrim($line,"\r\n");
}
function reply($conn,string $response):void { verify(fwrite($conn,$response."\r\n")!==false,'SMTP response'); }
if(($argv[1]??'')==='--server') {
    $port=(int)$argv[2];
    verify(in_array($port,[587,465],true),'test port');
    $destination=$argv[3];
    $context=stream_context_create(['ssl'=>['local_cert'=>LAB.'/cert.pem','local_pk'=>LAB.'/key.pem','verify_peer'=>false,'allow_self_signed'=>true,'crypto_method'=>STREAM_CRYPTO_METHOD_TLS_SERVER]]);
    $server=stream_socket_server('tcp://127.0.0.1:'.$port,$errno,$errstr,STREAM_SERVER_BIND|STREAM_SERVER_LISTEN,$context);
    verify(is_resource($server),'loopback listener');
    echo "READY\n"; fflush(STDOUT);
    $conn=stream_socket_accept($server,10);
    verify(is_resource($conn),'accepted connection');
    stream_set_timeout($conn,10);
    $encrypt=static function()use($conn):void {
        verify(stream_socket_enable_crypto($conn,true,STREAM_CRYPTO_METHOD_TLS_SERVER)===true,'TLS negotiated');
        verify(isset(stream_get_meta_data($conn)['crypto']['protocol']),'connection encrypted');
    };
    if($port===465)$encrypt();
    reply($conn,'220 portable.test local fixture');
    expect($conn,'/^EHLO /');
    if($port===587){
        reply($conn,"250-portable.test\r\n250 STARTTLS");
        expect($conn,'/^STARTTLS$/');
        reply($conn,'220 Ready for TLS');
        $encrypt();
        expect($conn,'/^EHLO /');
    }
    reply($conn,"250-portable.test\r\n250 AUTH LOGIN");
    expect($conn,'/^AUTH LOGIN$/');
    reply($conn,'334 '.base64_encode('Username:'));
    verify(base64_decode(expect($conn,'/^[A-Za-z0-9+\/=]+$/'),true)==='test-sender','authenticated user');
    reply($conn,'334 '.base64_encode('Password:'));
    verify(base64_decode(expect($conn,'/^[A-Za-z0-9+\/=]+$/'),true)==='temporary-test-credential','authenticated password');
    reply($conn,'235 2.7.0 Authentication successful');
    expect($conn,'/^MAIL FROM:<form@example\.org>$/i');
    reply($conn,'250 sender accepted');
    expect($conn,'/^RCPT TO:<team@example\.org>$/i');
    reply($conn,'250 recipient accepted');
    expect($conn,'/^DATA$/i');
    reply($conn,'354 End with dot');
    $message='';
    while(($line=fgets($conn,8192))!==false && rtrim($line,"\r\n")!=='.'){
        verify(strlen($message)+strlen($line)<200000,'bounded message');
        $message.=str_starts_with($line,'..')?substr($line,1):$line;
    }
    verify($line!==false && strlen($message)>0,'message received');
    verify(file_put_contents($destination,$message)===strlen($message),'captured message');
    reply($conn,'250 accepted');
    expect($conn,'/^QUIT$/i');
    reply($conn,'221 closing');
    fclose($conn);fclose($server);
    exit;
}
require LAB.'/public/mail/common.php';
set_exception_handler(static function(Throwable $e):void { fwrite(STDERR,"SMTP fixture failed at source line ".$e->getLine()."\n");exit(1); });
try{ publicIp('127.0.0.1'); throw new LogicException('private IP accepted'); }catch(RuntimeException $e){}
foreach([587,465] as $port){
    $destination=LAB.'/smtp-'.$port.'.eml';
    $process=proc_open([PHP_BINARY,__FILE__,'--server',(string)$port,$destination],[['pipe','r'],['pipe','w'],STDERR],$pipes);
    verify(is_resource($process),'fixture process');
    fclose($pipes[0]); stream_set_timeout($pipes[1],10);
    try{
        verify(trim((string)fgets($pipes[1]))==='READY','listener readiness');
        $cfg=['transport'=>'smtp','host'=>'portable.test','port'=>(string)$port,'user'=>'test-sender','password'=>'temporary-test-credential','from'=>'form@example.org'];
        $mail=composeMessage($cfg,'team@example.org','Local SMTP test','日本語の本文',[],null,'visitor@example.org');
        // Only the fixture overrides the connection target, preserving peer-name and certificate checks.
        // Product notify() continues to reject local/private SMTP hosts.
        $mail->Host='127.0.0.1';
        $mail->SMTPOptions['ssl']['cafile']=LAB.'/cert.pem';
        verify($mail->send(),'encrypted delivery');
        $raw=file_get_contents($destination);
        verify(is_string($raw)&&str_contains($raw,'visitor@example.org')&&str_contains($raw,'team@example.org'),'message headers');
        $decoded=quoted_printable_decode($raw);
        verify(str_contains($decoded,'日本語の本文')||str_contains($raw,base64_encode('日本語の本文')),'UTF-8 body');
        verify(!str_contains($raw,'temporary-test-credential'),'no credential in message');
        echo ($port===587?'STARTTLS':'SMTPS')." authenticated delivery passed.\n";
    }finally{
        fclose($pipes[1]);
        $status=proc_get_status($process);
        if($status['running']) proc_terminate($process);
        proc_close($process);
    }
}
