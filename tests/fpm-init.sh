#!/bin/sh
# Dedicated disposable FPM container; no network, shared volume only.
set -eu
lab=/tmp/portable-http
test ! -e "$lab/cert.pem"
umask 022
mkdir -p "$lab/public" "$lab/mail-sink" "$lab/sessions"
for mode in csv sqlite mail stress-csv stress-sqlite; do
  mkdir "$lab/public/$mode"
  cp -R /lab/export/. "$lab/public/$mode/"
done
php -r '$file=$argv[1]; $p=require $file; $p["fields"][]=["id"=>"ffile","type"=>"file","label"=>"Upload"]; $p["fields"][]=["id"=>"fsign","type"=>"signature","label"=>"Signature"]; file_put_contents($file,"<?php return ".var_export($p,true).";");' "$lab/public/sqlite/definition.php"
# Independent finite-quota installations for real concurrent receipt tests.
for mode in stress-csv stress-sqlite; do
  php -r '$file=$argv[1]; $p=require $file; $p["limit"]=10; file_put_contents($file,"<?php return ".var_export($p,true).";");' "$lab/public/$mode/definition.php"
done
mkdir -p "$lab/public/nested/contact folder"
cp -R /lab/export/. "$lab/public/nested/contact folder/"
cat > "$lab/public/host.php" <<'PHP'
<!doctype html><html><meta charset="utf-8"><h1>Existing PHP page</h1>
<?php include __DIR__ . '/csv/embed.php'; ?>
PHP
cat > "$lab/public/nested/page.php" <<'PHP'
<!doctype html><html><meta charset="utf-8"><h1>Existing nested PHP page</h1>
<?php include __DIR__ . '/contact folder/embed.php'; ?>
PHP
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=portable.test -addext subjectAltName=DNS:portable.test -addext basicConstraints=critical,CA:FALSE -keyout "$lab/key.pem" -out "$lab/cert.pem" >/dev/null 2>&1
chown -R www-data:www-data "$lab"
# nginx only needs to traverse the parent to serve the public child; it cannot read private 0700 dirs.
chmod 711 "$lab"
chmod 700 "$lab/mail-sink" "$lab/sessions"
chmod 600 "$lab/key.pem"
exec php-fpm -F
