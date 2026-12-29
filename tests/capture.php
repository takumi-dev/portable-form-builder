<?php
// Test sink for PHP mail(). Never relay to the network.
$path = getenv('PORTABLE_TEST_SINK');
if (!$path || !is_file($path)) exit(1);
exit(file_put_contents($path, stream_get_contents(STDIN)) === false ? 1 : 0);
