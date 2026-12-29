FROM php:8.4-apache
RUN docker-php-ext-install -j1 pdo_mysql
