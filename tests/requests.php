<?php
declare(strict_types=1);

// CLI only. The request adapter never enters an exported project.
if (PHP_SAPI !== 'cli' || PHP_VERSION_ID < 80200) exit(1);

if (($argv[1] ?? '') === '--storage') {
    $_SERVER['DOCUMENT_ROOT'] = $argv[2];
    http_response_code(200);
    ob_start();
    register_shutdown_function(static function () {
        echo json_encode([http_response_code(), ob_get_clean()], JSON_THROW_ON_ERROR);
    });
    require $argv[3].'/common.php';
    echo storage();
    exit;
}

if (($argv[1] ?? '') === '--request') {
    [$root, $page, $sid, $fields, $server] = json_decode(stream_get_contents(STDIN), true, 512, JSON_THROW_ON_ERROR);
    $_POST = $fields ?? [];
    $_SERVER = $server + [
        'HTTPS'=>'on', 'REQUEST_METHOD'=>$fields === null ? 'GET' : 'POST',
        'REMOTE_ADDR'=>'127.0.0.1', 'DOCUMENT_ROOT'=>$root.'/public', 'SERVER_NAME'=>'example.invalid',
    ];
    session_save_path($root.'/sessions');
    if ($sid !== '') session_id($sid);
    http_response_code(200);
    ob_start();
    register_shutdown_function(static function () {
        $body = ob_get_clean();
        echo json_encode([http_response_code(), session_id(), $body], JSON_THROW_ON_ERROR);
    });
    require $root.'/public/form/'.$page.'.php';
    exit;
}

function check(bool $result, string $label): void {
    if (!$result) throw new RuntimeException('Request fixture failed: '.$label);
}

function request(string $page, ?array $fields = null, int $expected = 200, array $server = []): string {
    global $root, $sid;
    $process = proc_open(
        [PHP_BINARY, '-d', 'sendmail_path=/bin/false', __FILE__, '--request'],
        [['pipe','r'], ['pipe','w'], STDERR], $pipes
    );
    check(is_resource($process), 'CLI process');
    fwrite($pipes[0], json_encode([$root, $page, $sid, $fields, $server], JSON_THROW_ON_ERROR));
    fclose($pipes[0]);
    $reply = stream_get_contents($pipes[1]);
    fclose($pipes[1]);
    check(proc_close($process) === 0, 'CLI execution');
    [$status, $cookie, $body] = json_decode($reply, true, 512, JSON_THROW_ON_ERROR);
    check($status === $expected, "$page expected $expected, received $status");
    if ($cookie !== '') $sid = $cookie;
    return $body;
}

function token(): string {
    return json_decode(request('submit'), true, 512, JSON_THROW_ON_ERROR)['token'];
}

function checkReason(array $data, int $code, string $expected): void {
    $body = request('submit', $data, $code);
    check(json_decode($body, true, 512, JSON_THROW_ON_ERROR) === ['ok'=>false,'reason'=>$expected], $expected);
}

function cleanup(string $dir): void {
    foreach (new FilesystemIterator($dir) as $file) {
        if ($file->isDir() && !$file->isLink()) cleanup($file->getPathname());
        else unlink($file->getPathname());
    }
    rmdir($dir);
}

umask(0077);
$export = $argv[1] ?? '.tmp/php';
$key = file_get_contents($argv[2] ?? '.tmp/setup-key');
check(is_string($key) && strlen($key) === 32, 'test export key');
check(extension_loaded('pdo_sqlite'), 'enable pdo_sqlite');
// A domain root nested in public_html must not write into the main site's public root.
$root = realpath(sys_get_temp_dir()).'/pf-nested-'.bin2hex(random_bytes(12));
check(mkdir($root,0700), 'nested root');
try {
    $documentRoot = $root.'/public_html/subdomain';
    $site = $documentRoot.'/form';
    check(mkdir($site,0700,true), 'nested site');
    foreach (['common.php','mail-config.php'] as $name) check(copy($export.'/'.$name,$site.'/'.$name), 'nested test copy');
    $suffix = '/.portable-'.substr(hash('sha256',realpath($site)),0,24);
    $parentPublic = $root.'/public_html';
    $legacy = $parentPublic.$suffix;
    $private = $root.$suffix;
    $probe = static function () use ($documentRoot,$site): array {
        $process=proc_open([PHP_BINARY,__FILE__,'--storage',$documentRoot,$site], [['pipe','r'],['pipe','w'],STDERR],$pipes);
        check(is_resource($process),'nested subprocess');
        fclose($pipes[0]);$reply=stream_get_contents($pipes[1]);fclose($pipes[1]);
        check(proc_close($process)===0,'nested exit');
        return json_decode($reply,true,512,JSON_THROW_ON_ERROR);
    };
    check(mkdir($legacy,0700),'legacy directory');
    check(file_put_contents($legacy.'/preserve.txt','legacy fixture')!==false,'legacy data');
    check($probe()[0]===503 && file_get_contents($legacy.'/preserve.txt')==='legacy fixture' && !file_exists($private),'legacy migration fails closed');
    cleanup($legacy);
    chmod($root,0770);
    check($probe()[0]===503 && !file_exists($private),'nested unsafe parent rejected');
    chmod($root,0700);
    check($probe()===[200,$private] && is_dir($private) && (fileperms($private)&0077)===0,'nested private above public_html');
    check(!file_exists($legacy),'nothing under broader public root');
    echo "Nested public_html fixture passed.\n";
} finally { cleanup($root); }
foreach (['csv','sqlite'] as $storage) {
    $root = realpath(sys_get_temp_dir()).'/pf-'.bin2hex(random_bytes(12));
    check(mkdir($root,0700), 'temporary directory');
    try {
        $sid = '';
        $site = $root.'/public/form';
        mkdir($site,0700,true);
        mkdir($root.'/sessions',0700);
        foreach (glob($export.'/*.php') as $file) check(copy($file,$site.'/'.basename($file)), 'test copy');
        $p = require $site.'/definition.php';
        $ids = array_column($p['fields'],'id');
        $definition = static function (array $project) use ($site) {
            // Variants only change this temporary copy.
            $php = '<?php return '.var_export($project,true).';';
            check(file_put_contents($site.'/definition.php',$php) === strlen($php), 'project variant');
        };
        request('setup',null,503,['HTTPS'=>'off']);
        chmod($root,0770);
        request('setup',null,503);
        chmod($root,0700);
        $private=$root.'/.portable-'.substr(hash('sha256',realpath($site)),0,24);
        check(symlink($root.'/sessions',$private),'test symlink');
        request('setup',null,503);
        unlink($private);
        $html = request('setup');
        check(preg_match('/name="csrf" value="([0-9a-f]+)"/',$html,$matches) === 1, 'setup page');
        $settings = ['csrf'=>$matches[1],'key'=>$key,'private'=>'yes','storage'=>$storage,'transport'=>'off','action'=>'save'];
        request('setup',['csrf'=>'wrong'] + $settings,403);
        request('setup',['key'=>'wrong'] + $settings,403);
        request('setup',['private'=>''] + $settings,422);
        check(str_contains(request('setup',$settings),'locked'), 'setup lock');
        request('setup',null,404);
        request('setup',$settings,404);
        $dirs = glob($root.'/.portable-*');
        check(count($dirs) === 1 && (fileperms($dirs[0]) & 0077) === 0, 'private directory');
        $dir = $dirs[0];
        $data = ['_token'=>token(),$ids[0]=>'Example',$ids[1]=>'Sample',$ids[2]=>'demo@example.org',$ids[3]=>'=demo'];
        checkReason(['_token'=>''] + $data,403,'session');
        request('submit',$data,403,['HTTP_SEC_FETCH_SITE'=>'cross-site']);
        request('submit',['website_check'=>'filled'] + $data,403);
        request('submit',[$ids[2]=>'invalid'] + $data,422);
        request('submit',[$ids[0]=>['invalid']] + $data,422);
        check(json_decode(request('submit',$data),true) === ['ok'=>true], 'accepted');
        checkReason($data,403,'session');
        check(!file_exists($site.'/config.json') && !glob($site.'/*.csv') && !glob($site.'/*.sqlite'), 'public files');
        if ($storage === 'csv') {
            $csv = file($dir.'/responses-'.$p['key'].'.csv');
            check(count($csv) === 2 && str_contains($csv[1],"'=demo"), 'CSV output and duplicate protection');
            $again = ['_token'=>token()] + $data;
            $definition(['limit'=>1] + $p);
            checkReason($again,409,'full');
            $definition(['end'=>'2000-01-01T00:00'] + $p);
            checkReason($again,403,'closed');
            $definition($p);
            // Two invalid fields, one acceptance, one full and one closed attempt.
            for ($i=0;$i<7;$i++) request('submit',[$ids[2]=>'bad'] + $again,422);
            checkReason($again,429,'rate');
            check(file_get_contents($dir.'/count') === '1', 'rate counter');
        } else {
            $db = new PDO('sqlite:'.$dir.'/data.sqlite');
            $answer = static function (array $more) use ($db,$data): array {
                $fresh = token();
                request('submit',['_token'=>$fresh] + $more + $data);
                $stmt = $db->prepare('SELECT answers FROM portable_answers WHERE receipt=?');
                $stmt->execute([hash('sha256',$fresh)]);
                return json_decode($stmt->fetchColumn(),true,512,JSON_THROW_ON_ERROR);
            };
            $p['fields'][] = ['id'=>'fqty','type'=>'number','label'=>'Quantity','conditions'=>[
                ['id'=>$ids[0],'op'=>'=','value'=>'Example'],['id'=>$ids[1],'op'=>'!=','value'=>'Skip']
            ]];
            $p['fields'][] = ['id'=>'ftotal','type'=>'calc','source'=>'fqty','label'=>'Total','factor'=>25,'add'=>10];
            $p['fields'][] = ['id'=>'fnext','type'=>'calc','source'=>'ftotal','label'=>'Final','factor'=>2];
            $definition($p);
            $values = $answer(['fqty'=>'3','ftotal'=>'0','fnext'=>'0']);
            check($values['ftotal']==='85' && $values['fnext']==='170', 'server arithmetic');
            $values = $answer(['fqty'=>'']);
            check($values['ftotal']==='' && $values['fnext']==='', 'optional source');
            $values = $answer([$ids[1]=>'Skip','fqty'=>'4','ftotal'=>'11']);
            check(!array_intersect(['fqty','ftotal','fnext'],array_keys($values)), 'hidden dependencies');
            check((int)$db->query('SELECT COUNT(*) FROM portable_answers')->fetchColumn() === 4, 'SQLite count');
            unset($answer,$db);
        }
        echo "PHP fixture passed ($storage). No outbound delivery.\n";
    } finally {
        cleanup($root);
    }
}
