#!/bin/sh
# Run only in disposable php:*-apache with network_mode: none.
set -eu
lab=/tmp/portable-http
test ! -e "$lab"
umask 077
php -l /lab/http.php
php -l /lab/capture-http.php
php -l /lab/smtp.php
mkdir -p "$lab/public" "$lab/mail-sink" "$lab/sessions"
modes="csv sqlite mail"
if [ "${PORTABLE_TEST_MYSQL:-}" = 1 ]; then modes="$modes mysql"; fi
for mode in $modes; do
    mkdir "$lab/public/$mode"
    cp -R /lab/export/. "$lab/public/$mode/"
done
# Add test-only optional attachment and signature fields to the isolated SQLite variant.
php -r '$file=$argv[1]; $p=require $file; $p["fields"][]=["id"=>"ffile","type"=>"file","label"=>"Upload"]; $p["fields"][]=["id"=>"fsign","type"=>"signature","label"=>"Signature"]; file_put_contents($file,"<?php return ".var_export($p,true).";");' "$lab/public/sqlite/definition.php"
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=portable.test -addext subjectAltName=DNS:portable.test -addext basicConstraints=critical,CA:FALSE -keyout "$lab/key.pem" -out "$lab/cert.pem" >/dev/null 2>&1
chown -R www-data:www-data "$lab"
chmod 700 "$lab"
a2enmod ssl >/dev/null
printf "ServerName portable.test\n" >/etc/apache2/conf-available/portable-name.conf
a2enconf portable-name >/dev/null
a2dissite 000-default >/dev/null
cat >/etc/apache2/sites-available/portable-test.conf <<'APACHE'
<VirtualHost 127.0.0.1:443>
    ServerName portable.test
    DocumentRoot /tmp/portable-http/public
    SSLEngine on
    SSLCertificateFile /tmp/portable-http/cert.pem
    SSLCertificateKeyFile /tmp/portable-http/key.pem
    <Directory /tmp/portable-http/public>
        Require all granted
        AllowOverride None
        Options -Indexes
    </Directory>
    php_admin_value sendmail_path "/usr/local/bin/php /lab/capture-http.php"
    php_admin_value session.save_path "/tmp/portable-http/sessions"
    php_admin_value upload_max_filesize 3M
    php_admin_value post_max_size 16M
</VirtualHost>
APACHE
a2ensite portable-test >/dev/null
apache2-foreground >/tmp/portable-http-apache.log 2>&1 &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT HUP INT TERM
try=0
until php -r '$c=curl_init("https://portable.test/csv/index.html"); curl_setopt_array($c,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_RESOLVE=>["portable.test:443:127.0.0.1"],CURLOPT_CAINFO=>"/tmp/portable-http/cert.pem",CURLOPT_PROXY=>"",CURLOPT_TIMEOUT=>1]); exit(curl_exec($c)!==false && curl_getinfo($c,CURLINFO_RESPONSE_CODE)===200?0:1);'; do
    try=$((try+1)); if [ "$try" -ge 20 ]; then cat /tmp/portable-http-apache.log; exit 1; fi
    sleep 1
done
# Prove the Apache SAPI itself can run the disconnected mail sink before testing the application.
cat > "$lab/public/probe.php" <<'PHP'
<?php
header('Content-Type: application/json');
$checks = [
    'path' => ini_get('sendmail_path') === '/usr/local/bin/php /lab/capture-http.php',
    'script' => is_readable('/lab/capture-http.php'),
    'directory' => is_writable('/tmp/portable-http/mail-sink'),
];
$checks['mail'] = !in_array(false,$checks,true) && mail('team@example.org','Probe','Local sink probe');
echo json_encode($checks);
PHP
chown www-data:www-data "$lab/public/probe.php"
php -r '$c=curl_init("https://portable.test/probe.php"); curl_setopt_array($c,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_RESOLVE=>["portable.test:443:127.0.0.1"],CURLOPT_CAINFO=>"/tmp/portable-http/cert.pem",CURLOPT_PROXY=>"",CURLOPT_TIMEOUT=>3]); $res=json_decode(curl_exec($c),true); echo json_encode($res),PHP_EOL; exit($res===["path"=>true,"script"=>true,"directory"=>true,"mail"=>true]?0:1);' || { cat /tmp/portable-http-apache.log; exit 1; }
rm "$lab/public/probe.php"
rm "$lab/mail-sink/"*.eml
php /lab/http.php
php /lab/smtp.php
