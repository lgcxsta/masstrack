#Spécifie que l'image de base est php v8.3 avec apache intégré
FROM php:8.3-apache

# Argument passé par compose.dev.yaml/compose.prod.yaml (prod)
ARG APP_ENV=prod

# Installer l'extension PHP pour parler avec MySQL (PDO)
RUN docker-php-ext-install pdo pdo_mysql

# Copier le bon fichier de configuration PHP selon l'environnement
COPY docker/php.${APP_ENV}.ini /usr/local/etc/php/conf.d/custom.ini

# Copier le code de l'app dans le dossier web d'Apache
COPY src/ /var/www/html/

# Donner les bons droits au serveur web
RUN chown -R www-data:www-data /var/www/html