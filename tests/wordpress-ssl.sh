#!/bin/sh
# Run inside the disposable WordPress container only.
set -eu
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=wordpress.test -addext subjectAltName=DNS:wordpress.test -addext basicConstraints=critical,CA:FALSE -keyout /tmp/portable-wp.key -out /tmp/portable-wp.crt >/dev/null 2>&1
chmod 600 /tmp/portable-wp.key
a2enmod ssl >/dev/null
cat >/etc/apache2/sites-available/portable-wp-ssl.conf <<'APACHE'
<VirtualHost *:443>
 ServerName wordpress.test
 DocumentRoot /var/www/html
 SSLEngine on
 SSLCertificateFile /tmp/portable-wp.crt
 SSLCertificateKeyFile /tmp/portable-wp.key
 <Directory /var/www/html>
  Require all granted
  AllowOverride All
 </Directory>
</VirtualHost>
APACHE
a2ensite portable-wp-ssl >/dev/null
apache2ctl -k graceful
