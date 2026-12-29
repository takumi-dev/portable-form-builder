# Verificación local (para desarrolladores)

[English](LOCAL.md) · [日本語](LOCAL.ja.md) · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · Español · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## Ver el editor

### Archivos y vistas previas

- Abre `dist/collection.html?ui=es` para comparar las plantillas con fotos.
- Conserva index.html a su lado para que funcione el enlace al editor.
- Abre `dist/gallery.html?ui=es` para ver una demostración autocontenida del editor de escritorio, las plantillas, la vista de teléfono, los dos modos de correo, la guía de correo, Exportar y la guía de instalación.
- La demostración usa marcos aislados.
- Usa `dist/index.html?ui=es` para editar, exportar y guardar diseños.
- Selecciona la lengua del editor en la cabecera sin alterar el idioma del formulario.
- Los controles estándar y los mensajes de ejecución siguen el idioma independiente del formulario; los textos creados por el usuario no se traducen.
- Las guías de configuración, instalación y correo admiten nueve lenguas mediante su propia selección de idioma.
- La configuración de ejemplo en `dist/setup-preview.html?ui=es` no contiene una clave real, no acepta contraseñas y no puede guardar ni enviar correo.

### Iniciar y detener el editor

Solo para desarrollo, instala Node.js, npm y unzip. El editor en el navegador y los formularios exportados no necesitan Node.js.

- **Requisitos de todas las pruebas automáticas (archivo de bloqueo actual):** Node.js desde 22.22.2 en la serie 22.x, desde 24.15.0 en la serie 24.x o desde 26.0.0. El rango lo determinan las dependencias de las pruebas DOM.
- **Versiones verificadas localmente:** Node 22.23.4 y 26.15.1 (compilación, pruebas de modelo y DOM, y generación del sitio). Node 22.18.0 superó solo la compilación y las pruebas de modelo; queda fuera del rango de las dependencias DOM.
- La CI usa Node 24 en la matriz de versiones de PHP y comprueba por separado la compilación, las pruebas automáticas y la generación del sitio con Node 22 y 26. No hace falta fijar una versión concreta.

Con una copia limpia del repositorio, ejecuta:

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- Abre [el editor](http://127.0.0.1:4173/?ui=es), [la galería](http://127.0.0.1:4173/gallery.html?ui=es) o [la vista previa de configuración](http://127.0.0.1:4173/setup-preview.html?ui=es).
- Detén el editor local con `docker compose stop editor`.
- Si Docker no puede asignar una red, usa `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`.
- Su puerto HTTP solo escucha en loopback.
- Únicamente se sirve la carpeta dist.

## Ejecutar las comprobaciones de publicación

- Usa un equipo de desarrollo con las dependencias anteriores, Docker Compose funcional y los navegadores Playwright correspondientes.
- La orden de instalación de navegadores se necesita una vez por versión de Playwright.
- Puede ser necesario descargar imágenes de contenedores y navegadores.

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### Alcance de las comprobaciones

- La orden compila el editor, comprueba archivos de proyecto, crea ZIP de prueba nuevos, comprueba Compose, ejecuta contenedores aislados de prueba PHP CLI y HTTPS/SMTP, inicia los tres motores de navegador y revisa los 84 ZIP estáticos en dos tamaños de pantalla.
- También ejecuta las pruebas de nginx/FPM, PHP include, concurrencia acotada, frameworks y WordPress descritas más abajo.
- Para MySQL facilita una subred privada Docker libre (por ejemplo, `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release`, tras comprobar esa subred frente a las rutas de host y Docker) y almacena primero en caché las imágenes MySQL y Apache requeridas.
- Si falla o se omite una etapa, la orden devuelve un código distinto de cero.
- Las comprobaciones independientes continúan.
- Solo los nombres de etapas y sus resultados se guardan en `.tmp/verification.json`.
- Las capturas se guardan en `.tmp/screens/`.
- La prueba de importación y ZIP de 300 campos también registra tiempos y tamaños.
- Usa únicamente imágenes de la ejecución actual.
- Mantén privado el resto de `.tmp/`; contiene una clave temporal de configuración.
- Un resultado correcto aún requiere una revisión visual y pruebas de alojamiento y correo separadas.

## Probar la exportación PHP

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### Pruebas PHP CLI y HTTPS

- La suite DOM crea un archivo en .tmp y lo extrae antes de esta etapa.
- El contenedor CLI de PHP 8.4 lee esa exportación, comprueba la sintaxis de los archivos PHP, simula configuración y envíos con CSV y SQLite, construye mensajes usando ambos tipos de cifrado SMTP y pasa un correo local a un receptor de pruebas aislado.
- No hay llamadas de correo externas.
- La prueba adicional verify-http sirve el ZIP real mediante HTTPS y comprueba la captura de correo local y SMTP STARTTLS/SMTPS con verificación de certificados y credenciales sintéticas; no intervienen proveedores reales ni endpoints públicos.
- La primera descarga de imágenes necesita conectividad.

### Pruebas sin Docker

- Para ejecutar la misma prueba de peticiones sin Docker, usa PHP 8.2+ con mbstring, fileinfo, sessions, pdo_sqlite y proc_open.
- Ejecuta `php tests/requests.php` desde la raíz del repositorio.
- La prueba CLI se ejecuta solo en un equipo de desarrollo.
- El formulario exportado no requiere proc_open.
- Utiliza un host dedicado de pruebas con HTTPS para completar la instalación real descrita en [INSTALL.es.md](INSTALL.es.md).

## Capturar imágenes de pantalla

```sh
npm run screens
```

### Capturas de pantalla

- Esto inicia un contexto Playwright nuevo y sin conexión y representa la compilación local con respuestas en memoria.
- Escribe editor.png, editor-ja.png, mobile.png, templates.png, beauty.png, add-template.png, apply-design.png, bookings-mobile.png, preview-mobile.png, button-style.png, export.png, export-mobile.png, install.png, mail-help.png y setup.png en .tmp/screens.
- Comprueba los límites de cada miniatura en anchuras de escritorio y teléfono.
- En macOS, el script puede usar Chrome instalado.
- En otras plataformas, instala primero el navegador Playwright con `npx playwright install chromium`.
- Usa únicamente datos de ejemplo; la prueba nunca carga tu perfil personal de navegador.

## Pruebas adicionales de compatibilidad y concurrencia acotada

Usa ZIP de prueba nuevos generados con `npm test && npm run test:dom`. No se expone ningún endpoint público.

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM y concurrencia acotada

- La prueba FPM utiliza las imágenes almacenadas PHP 8.3.36 FPM y nginx:alpine, un volumen dedicado y un espacio de nombres loopback compartido sin red.
- Ejecuta la configuración y envío HTTPS reales, CSV, SQLite, correo PHP local, comprobaciones de datos privados y PHP include en una página existente, incluida una subcarpeta codificada como URL.
- La prueba de concurrencia acotada inicia 12 sesiones de cookies independientes para un límite de 10, verifica resultados admitidos y rechazados, y compara el conjunto exacto de recibos almacenados en CSV/SQLite.
- No es una prueba de rendimiento máximo ni de carga.

### Inserción en páginas existentes

- La prueba de integración crea ZIP reales a través del editor para namespace, inherit, shadow e iframe, los extrae y carga los fragmentos generados en HTML simple y en los recursos CSS Bootstrap 5.3.9/Tailwind 4.3.5 oficiales y fijados, con anchuras de escritorio y teléfono.
- Las dependencias de framework son solo de pruebas, en .tmp/frameworks.
- Comprueba desbordamientos, estilos del host, ID de rótulos duplicados, herencia tipográfica y dos envíos independientes; el receptor API externo se simula.
- Usa `--system-chrome` solo para una prueba local limitada del navegador instalado.

### WordPress

- WordPress usa una red interna desechable y una página local sintética creada con WP-CLI en caché.
- El navegador lee HTML y recursos generados por WordPress a través de HTTPS, mediante un puente CLI persistente que valida certificados dentro del contenedor aislado, sin publicar puertos.
- Se ha probado WordPress 7.1.5 con Twenty Twenty-Five.
- Los bloques HTML personalizados con scripts requieren permiso para guardar HTML sin filtrar; no cambies roles públicos para eludir los filtros de WordPress.
- Las cuatro integraciones estáticas se prueban con una API HTTPS simulada, no con almacenamiento PHP real en WordPress.
- El host debe seguir proporcionando un directorio padre privado seguro y escribible para el paquete PHP.
- Estas pruebas de compatibilidad local son opcionales; nunca modifican una instalación real de WordPress.

## Aceptación con proveedor

- Usa una instalación HTTPS privada, desechable, con su propia raíz de documentos.
- Verifica que esa ruta no sea un alias de un sitio activo.
- Usa exclusivamente direcciones autorizadas y un remitente permitido por el proveedor.

```sh
npm run build
node tests/prepare-delivery.mjs
```

### Preparar las exportaciones de prueba

- La segunda orden ejecuta el editor local y crea dos ZIP distintos de una sola respuesta y sus claves privadas correspondientes en `.tmp/acceptance/`.
- No envía nada.
- Mantén los archivos de clave fuera del servidor web.
- Los nombres de archivo identifican la prueba prevista.
- Selecciona correo local o SMTP en el asistente correspondiente.
- Prueba los dos por separado.

1. Extrae únicamente el ZIP previsto. Colócalo en una instalación de prueba separada que no comparta el directorio público del sitio real y restringe el acceso a las personas autorizadas.
2. Para probar primero la notificación al administrador, deja desactivados el envío de prueba de configuración y la respuesta automática. Guarda la configuración, introduce direcciones autorizadas de prueba y datos ficticios, y envía una vez desde la pantalla de confirmación. El envío de prueba de la configuración es otro correo aparte.
3. Revisa la bandeja de entrada y spam buscando el marcador de prueba del asunto. Si no llega un mensaje, no lo reenvíes: comprueba los registros y rebotes del proveedor. Examina las cabeceras de autenticación añadidas por el servidor de correo receptor.
4. Para probar por separado la respuesta automática, configura Turnstile en un entorno de prueba nuevo. Verifica las direcciones de destinatario y respuesta y prevé dos mensajes.
5. Al terminar, elimina la instalación dedicada de pruebas. Gestiona los datos privados y credenciales relacionados con el procedimiento del administrador. Nunca conserves el código fuente del correo real, claves ni direcciones en el repositorio.

### Inspección opcional sin conexión

- Para una inspección opcional sin conexión, ejecuta `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml` con el marcador impreso exacto y el ID del servicio de autenticación del sistema de correo receptor.
- Usa `--expect-reply` con ambos mensajes para respuestas y `--expect-reply-to` cuando se haya activado esta opción.
- Se comprueba la función de los mensajes, codificación y estructura.
- Se resumen las cabeceras Authentication-Results coincidentes sin verificar firmas.
- Un resultado desconocido no es concluyente: comprueba por separado ubicación de entrega, resultados indicados y exactitud de las direcciones.

## Añadir un idioma

- Registra la configuración regional y su etiqueta nativa en `src/ui-locales.ts`.
- Traduce las cadenas del editor, los diálogos de `src/dialog-locales.ts` y los mensajes estándar del formulario en `src/runtime-locales.ts`.
- Mantén sincronizados `FORM_LOCALES` y `src/schema.mjs`/`src/schema.json`; no cambies textos de usuario ni plantillas.
- Añade una variante de README y enlaces de navegación, y ejecuta `npm test`, `npm run test:dom` y `npm run browser`.
- La configuración y las guías de instalación requieren sus propias traducciones al añadir un idioma.
