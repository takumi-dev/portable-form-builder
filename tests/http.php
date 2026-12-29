<?php
declare(strict_types=1);

// Executed only by the disposable Apache/nginx fixture. No external recipients or endpoints.
if (PHP_SAPI !== 'cli' || PHP_VERSION_ID < 80200 || !is_dir('/tmp/portable-http/public')) exit(1);
const LAB = '/tmp/portable-http';
function check(bool $ok, string $name): void {
    if (!$ok) throw new RuntimeException("HTTPS fixture: $name");
}
function request(string $path, ?array $data = null, int $status = 200, string $site = 'same-origin'): array {
    $headers = [];
    $ch = curl_init('https://portable.test' . $path);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CAINFO => LAB . '/cert.pem',
        CURLOPT_RESOLVE => ['portable.test:443:127.0.0.1'],
        CURLOPT_PROXY => '',
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_COOKIEJAR => LAB . '/cookies',
        CURLOPT_COOKIEFILE => LAB . '/cookies',
        CURLOPT_HTTPHEADER => ['Sec-Fetch-Site: ' . $site],
        CURLOPT_HEADERFUNCTION => static function ($ch, string $line) use (&$headers): int {
            if (str_contains($line, ':')) {
                [$key,$value] = explode(':',$line,2);
                $headers[strtolower($key)][] = trim($value);
            }
            return strlen($line);
        },
    ]);
    if ($data !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
    $body = curl_exec($ch);
    $response = curl_getinfo($ch,CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    check(is_string($body) && $response === $status, "$path expected $status, got $response");
    return [$body,$headers];
}
function getToken(string $prefix): string {
    [$body] = request("$prefix/submit.php");
    $result = json_decode($body,true,512,JSON_THROW_ON_ERROR);
    check(is_string($result['token']) && strlen($result['token']) === 64, 'one-time token');
    return $result['token'];
}
function assertJson(array $response, array $expected): void {
    check(json_decode($response[0],true,512,JSON_THROW_ON_ERROR) === $expected, 'JSON response');
}
function png(int $width, int $height): string {
    $chunk = static fn(string $name, string $data): string => pack('N',strlen($data)) . $name . $data . pack('N',crc32($name . $data));
    return "\x89PNG\r\n\x1A\n" . $chunk('IHDR',pack('NNCCCCC',$width,$height,8,6,0,0,0))
        . $chunk('IDAT',gzcompress(str_repeat("\0" . str_repeat("\0",$width*4),$height))) . $chunk('IEND','');
}
function assertPrivate(string $site): string {
    $dir = LAB . '/.portable-' . substr(hash('sha256', LAB . '/public/' . $site), 0, 24);
    check(is_dir($dir) && (fileperms($dir)&0077)===0, 'private directory mode');
    check(!file_exists(LAB . "/public/$site/config.json") && !glob(LAB . "/public/$site/*.csv") && !glob(LAB . "/public/$site/*.sqlite"), 'public directory does not contain answers');
    request("/" . basename($dir) . '/config.json',null,404);
    return $dir;
}
$key = file_get_contents('/lab/setup-key');
check(is_string($key) && strlen($key)===32,'export setup key');
$sites=['csv','sqlite','mail'];
if(getenv('PORTABLE_TEST_MYSQL')==='1') $sites[]='mysql';
foreach ($sites as $site) {
    $prefix = "/$site";
    @unlink(LAB . '/cookies');
    [$form] = request("$prefix/index.html");
    check(str_contains($form,'form.js'),'standalone HTML');
    request("$prefix/form.js");
    request("$prefix/form.css");
    [$html,$headers] = request("$prefix/setup.php");
    check(str_contains(implode(' ',$headers['content-security-policy']??[]),"frame-ancestors 'none'"),'setup CSP');
    check(str_contains(implode(' ',$headers['cache-control']??[]),'no-store'),'no cache');
    // The same ZIP copies share the origin cookie. Clear the fixture jar for setup on each copy.
    $cookies = implode(' ',$headers['set-cookie']??[]);
    check(str_starts_with($cookies,'__Host-PF') && str_contains(strtolower($cookies),'secure') && str_contains(strtolower($cookies),'httponly')
        && str_contains(strtolower($cookies),'samesite=lax'),'secure host-only cookie');
    check(preg_match('/name="csrf" value="([0-9a-f]+)"/',$html,$match)===1,'setup CSRF field');
    $settings=['csrf'=>$match[1],'key'=>$key,'private'=>'yes','action'=>'save','storage'=>$site==='mail'?'none':$site,'transport'=>$site==='mail'?'local':'off'];
    if ($site==='mail') $settings += ['to'=>'team@example.org','from'=>'form@example.org','replyTo'=>'yes'];
    if ($site==='mysql') $settings += ['dbhost'=>'db','dbname'=>'portable','dbuser'=>'portable','dbpass'=>'portable-local-db-fixture'];
    assertJson(request("$prefix/setup.php",['csrf'=>'bad']+$settings,403),['status'=>'auth']);
    assertJson(request("$prefix/setup.php",['key'=>'bad']+$settings,403),['status'=>'auth']);
    assertJson(request("$prefix/setup.php",['private'=>'']+$settings,422),['status'=>'private']);
    if ($site==='mysql') assertJson(request("$prefix/setup.php",['dbpass'=>'wrong-fixture-password']+$settings,422),['status'=>'database']);
    if ($site==='mail') {
        assertJson(request("$prefix/setup.php",['action'=>'test']+$settings),['status'=>'sent']);
        assertJson(request("$prefix/setup.php",['action'=>'test']+$settings,429),['status'=>'wait']);
    }
    assertJson(request("$prefix/setup.php",$settings),['status'=>'locked']);
    request("$prefix/setup.php",null,404);
    request("$prefix/setup.php",$settings,404);
    $dir = assertPrivate($site);
    $p = require LAB . "/public/$site/definition.php";
    $ids = array_column($p['fields'],'id');
    $data=['_token'=>getToken($prefix),$ids[0]=>'試験',$ids[1]=>'Sample',$ids[2]=>'visitor@example.org',$ids[3]=>'=試験'];
    assertJson(request("$prefix/submit.php",['_token'=>'']+$data,403),['ok'=>false,'reason'=>'session']);
    request("$prefix/submit.php",$data,403,'cross-site');
    request("$prefix/submit.php",['website_check'=>'bot']+$data,403);
    request("$prefix/submit.php",[$ids[2]=>'invalid']+$data,422);
    if ($site==='sqlite') {
        $upload=LAB.'/sample.png'; file_put_contents($upload,png(1,1));
        $bad=LAB.'/invalid.txt'; file_put_contents($bad,'not a document');
        $signature='data:image/png;base64,'.base64_encode(png(900,250));
        request("$prefix/submit.php",['ffile'=>new CURLFile($bad,'text/plain','unsafe.png'),'fsign'=>$signature]+$data,422);
        $data += ['ffile'=>new CURLFile($upload,'image/png','日本語.png'),'fsign'=>$signature];
    }
    if ($site==='mysql') {
        // Both real HTTP requests share the same session and one-time token.
        $multi = curl_multi_init();
        $handles = [];
        for($i=0;$i<2;$i++){
            $ch=curl_init('https://portable.test'.$prefix.'/submit.php');
            curl_setopt_array($ch,[
                CURLOPT_POSTFIELDS=>$data,CURLOPT_RETURNTRANSFER=>true,CURLOPT_CAINFO=>LAB.'/cert.pem',
                CURLOPT_RESOLVE=>['portable.test:443:127.0.0.1'],CURLOPT_PROXY=>'',CURLOPT_COOKIEFILE=>LAB.'/cookies',
                CURLOPT_TIMEOUT=>10,CURLOPT_HTTPHEADER=>['Sec-Fetch-Site: same-origin'],
            ]);
            curl_multi_add_handle($multi,$ch); $handles[]=$ch;
        }
        do {
            $status=curl_multi_exec($multi,$running);
            check($status===CURLM_OK,'parallel execution');
            if($running)curl_multi_select($multi,1.0);
        }while($running);
        $results=[];
        foreach($handles as $h){
            $results[curl_getinfo($h,CURLINFO_RESPONSE_CODE)]=json_decode(curl_multi_getcontent($h),true,512,JSON_THROW_ON_ERROR);
            curl_multi_remove_handle($multi,$h); curl_close($h);
        }
        curl_multi_close($multi); ksort($results);
        check($results===[200=>['ok'=>true],403=>['ok'=>false,'reason'=>'session']],'parallel single-use token');
    } else assertJson(request("$prefix/submit.php",$data),['ok'=>true]);
    assertJson(request("$prefix/submit.php",$data,403),['ok'=>false,'reason'=>'session']);
    check(file_get_contents($dir.'/count')==='1','exactly one accepted response');
    if ($site==='csv') {
        $rows=file($dir.'/responses-'.$p['key'].'.csv');
        check(count($rows)===2 && str_contains($rows[1],"'=試験"),'CSV formula protection and UTF-8');
    } elseif ($site==='sqlite') {
        $db=new PDO('sqlite:'.$dir.'/data.sqlite');
        $records=$db->query('SELECT receipt,answers FROM portable_answers')->fetchAll(PDO::FETCH_ASSOC);
        check(count($records)===1,'SQLite persisted one receipt');
        $row=$records[0];
        $values=json_decode($row['answers'],true,512,JSON_THROW_ON_ERROR);
        check($values['ffile']==='ffile.png' && $values['fsign']==='fsign.png','attachment metadata');
        check(hash_file('sha256',$dir.'/'.$row['receipt'].'-ffile.png')===hash_file('sha256',$upload),'original upload bytes');
        check(hash_file('sha256',$dir.'/'.$row['receipt'].'-fsign.png')===hash('sha256',png(900,250)),'signature bytes');
    } elseif ($site==='mysql') {
        $db=new PDO('mysql:host=db;dbname=portable;charset=utf8mb4','portable','portable-local-db-fixture',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
        $records=$db->query('SELECT receipt,answers FROM portable_answers')->fetchAll(PDO::FETCH_ASSOC);
        check(count($records)===1,'MySQL persisted one receipt after concurrent submission');
        $values=json_decode($records[0]['answers'],true,512,JSON_THROW_ON_ERROR);
        check($values[$ids[0]]==='試験'&&$values[$ids[3]]==='=試験','MySQL UTF-8 and exact values');
    } else {
        $files=glob(LAB.'/mail-sink/*.eml');
        check(count($files)===2,'test mail and real submission mail received exactly once');
        $raw=implode("\n",array_map('file_get_contents',$files));
        check(str_contains($raw,'team@example.org') && str_contains($raw,'form@example.org') && str_contains($raw,'visitor@example.org'),'recipient/from/reply-to');
        $decoded = [];
        foreach ($files as $file) {
            $normalized = str_replace("\r\n","\n",file_get_contents($file));
            [$head,$body]=array_pad(explode("\n\n",$normalized,2),2,'');
            $decoded[]=preg_match('/^Content-Transfer-Encoding: base64$/mi',$head) ? base64_decode($body,true) :
                (preg_match('/^Content-Transfer-Encoding: quoted-printable$/mi',$head)?quoted_printable_decode($body):$body);
        }
        check(str_contains(implode("\n",$decoded),'試験'),'mail body UTF-8');
    }
    echo "HTTPS/" . (getenv("PORTABLE_TEST_FPM")==="1"?"nginx/FPM":"Apache") . " $site checks passed.\n";
    @unlink(LAB.'/cookies');
}
if (getenv('PORTABLE_TEST_FPM')==='1') {
    [$host] = request('/host.php');
    check(str_contains($host,'<h1>Existing PHP page</h1>') && str_contains($host,'<script src="/csv/form.js"></script>'),'PHP include in existing page');
    [$nested] = request('/nested/page.php');
    check(str_contains($nested,'<script src="/nested/contact%20folder/form.js"></script>'),'nested PHP include path encoding');
    request('/nested/contact%20folder/form.js');
    echo "PHP includes: root and nested encoded paths passed.\n";
    foreach (['csv','sqlite'] as $storage) {
        $prefix='/stress-'.$storage;
        @unlink(LAB.'/cookies');
        [$html]=request($prefix.'/setup.php');
        check(preg_match('/name="csrf" value="([0-9a-f]+)"/',$html,$match)===1,'concurrency setup token');
        assertJson(request($prefix.'/setup.php',['csrf'=>$match[1],'key'=>$key,'private'=>'yes','action'=>'save','storage'=>$storage,'transport'=>'off']),['status'=>'locked']);
        $p=require LAB.'/public'.$prefix.'/definition.php'; $ids=array_column($p['fields'],'id');
        $handles=[];$tokens=[];$multi=curl_multi_init();
        for($i=0;$i<12;$i++){
            @unlink(LAB.'/cookies');
            $token=getToken($prefix); $tokens[]=$token;
            $jar=LAB.'/session-'.$storage.'-'.$i;
            check(rename(LAB.'/cookies',$jar),'independent session cookie');
            $ch=curl_init('https://portable.test'.$prefix.'/submit.php');
            curl_setopt_array($ch,[CURLOPT_POSTFIELDS=>['_token'=>$token,$ids[0]=>'受信'.$i,$ids[1]=>'Sample',$ids[2]=>'visitor@example.org',$ids[3]=>'同時受付'],CURLOPT_RETURNTRANSFER=>true,CURLOPT_CAINFO=>LAB.'/cert.pem',CURLOPT_RESOLVE=>['portable.test:443:127.0.0.1'],CURLOPT_PROXY=>'',CURLOPT_COOKIEFILE=>$jar,CURLOPT_TIMEOUT=>20,CURLOPT_HTTPHEADER=>['Sec-Fetch-Site: same-origin']]);
            curl_multi_add_handle($multi,$ch); $handles[]=$ch;
        }
        check(count(array_unique($tokens))===12,'distinct tokens');
        $started=microtime(true);
        do{
            $status=curl_multi_exec($multi,$running);check($status===CURLM_OK,'multi execution');
            if($running)curl_multi_select($multi,1.0);
        }while($running);
        $accepted=[];$full=0;$durations=[];
        foreach($handles as $i=>$ch){
            $code=curl_getinfo($ch,CURLINFO_RESPONSE_CODE);
            $body=json_decode(curl_multi_getcontent($ch),true,512,JSON_THROW_ON_ERROR);
            $durations[]=round(curl_getinfo($ch,CURLINFO_TOTAL_TIME)*1000,1);
            if($code===200&&$body===['ok'=>true])$accepted[]=$i;
            elseif($code===409&&$body===['ok'=>false,'reason'=>'full'])$full++;
            else check(false,'unexpected concurrent response '.$code);
            curl_multi_remove_handle($multi,$ch);curl_close($ch);unlink(LAB.'/session-'.$storage.'-'.$i);
        }
        curl_multi_close($multi);
        $wall=round((microtime(true)-$started)*1000,1);
        check(count($accepted)===10&&$full===2,'quota under concurrency');
        $dir=assertPrivate('stress-'.$storage);
        check(file_get_contents($dir.'/count')==='10','counter exact');
        $expected=array_map(fn($i)=>hash('sha256',$tokens[$i]),$accepted);sort($expected);
        if($storage==='csv'){
            $rows=array_map(fn($row)=>str_getcsv($row,',','"',''),file($dir.'/responses-'.$p['key'].'.csv'));
            check(count($rows)===11,'CSV header plus ten receipts');
            $actual=array_column(array_slice($rows,1),0);
        }else{
            $db=new PDO('sqlite:'.$dir.'/data.sqlite');
            $actual=$db->query('SELECT receipt FROM portable_answers')->fetchAll(PDO::FETCH_COLUMN);
        }
        sort($actual);check($actual===$expected,'exact receipt set persisted');
        sort($durations);echo json_encode(['storage'=>$storage,'parallel'=>12,'accepted'=>10,'full'=>2,'wallMs'=>$wall,'maxRequestMs'=>max($durations),'medianRequestMs'=>($durations[5]+$durations[6])/2],JSON_THROW_ON_ERROR)."\n";
    }
}
echo "Local HTTPS fixture passed. No outbound delivery.\n";
