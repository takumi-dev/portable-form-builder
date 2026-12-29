<?php
// CLI-only fetch bridge to the disposable local HTTPS WordPress container.
if(PHP_SAPI!=='cli')exit(1);
function fetchLocal(string $path): array {
    if(!str_starts_with($path,'/')||str_starts_with($path,'//')||preg_match('/[\r\n\0]/',$path))throw new RuntimeException('Invalid local path');
    $c=curl_init('https://wordpress.test'.$path);
    curl_setopt_array($c,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_CAINFO=>'/tmp/portable-wp.crt',CURLOPT_RESOLVE=>['wordpress.test:443:127.0.0.1'],CURLOPT_PROXY=>'',CURLOPT_FOLLOWLOCATION=>false,CURLOPT_TIMEOUT=>10,CURLOPT_HTTPHEADER=>['Host: wordpress.test','Accept-Encoding: identity']]);
    $body=curl_exec($c);
    if(!is_string($body))throw new RuntimeException('Local HTTPS connection failed');
    return ['status'=>curl_getinfo($c,CURLINFO_RESPONSE_CODE),'type'=>curl_getinfo($c,CURLINFO_CONTENT_TYPE),'body'=>base64_encode($body)];
}
if(($argv[1]??'')==='--stream'){
    while(($line=fgets(STDIN))!==false){
        try{$reply=fetchLocal(json_decode($line,true,512,JSON_THROW_ON_ERROR));}
        catch(Throwable $e){$reply=['error'=>'Local fixture fetch failed'];}
        echo json_encode($reply,JSON_THROW_ON_ERROR),"\n";fflush(STDOUT);
    }
}else echo json_encode(fetchLocal($argv[1]??''),JSON_THROW_ON_ERROR);
