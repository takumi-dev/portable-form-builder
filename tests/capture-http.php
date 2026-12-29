<?php
// Disconnected Docker HTTPS fixture only: capture the actual mail() handoff locally.
$dir='/tmp/portable-http/mail-sink';
if(PHP_SAPI!=='cli' || !is_dir($dir)) exit(1);
$file=$dir.'/'.bin2hex(random_bytes(16)).'.eml';
exit(file_put_contents($file,stream_get_contents(STDIN))===false?1:0);
