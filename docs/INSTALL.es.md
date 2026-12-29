# Crear y publicar un formulario

[English](INSTALL.md) · [日本語](INSTALL.ja.md) · [简体中文](INSTALL.zh-Hans.md) · [繁體中文](INSTALL.zh-Hant.md) · [한국어](INSTALL.ko.md) · Español · [Français](INSTALL.fr.md) · [Deutsch](INSTALL.de.md) · [Português (Brasil)](INSTALL.pt-BR.md)

Sin instalar programas especiales, puedes crear un formulario desde el navegador y colocarlo en tu propio sitio web.

**[Crear un formulario ahora en el editor en línea](https://takumi-dev.github.io/portable-form-builder/?ui=es)**

El editor en línea es una herramienta funcional. Puedes descargar el formulario creado como archivo ZIP listo para instalar. No hace falta registrarse.

## 1. Crea tu formulario

Elige un diseño de las plantillas, cambia las preguntas, los colores y la distribución. En la vista previa puedes comprobar cómo se verá en un teléfono.

![Lista de plantillas](images/templates-en.png)

![Editor del formulario](images/editor-en.png)

Consulta también el [manual de uso del editor](USER-GUIDE.es.md).

## 2. Descarga el formulario creado

Abre **Exportar**, selecciona la opción de alojamiento web y pulsa **Descargar ZIP**.

![Selección del método de instalación en el panel de exportación](images/export-en.png)

La **clave de configuración (Setup key)** que se muestra al descargar es una llave para abrir la configuración inicial en tu servidor. Guárdala en un lugar seguro de tu equipo. El ZIP incluye únicamente la información para verificarla, no la clave.

Si la pierdes, vuelve a exportar el ZIP antes de completar la configuración inicial.

## 3. Sube los archivos a tu alojamiento web

### Qué necesitas

- Un alojamiento web que pueda ejecutar PHP 8.2 o superior. Se necesitan sesiones de PHP y las extensiones mbstring y fileinfo.
- Una dirección web con HTTPS (SSL).
- Un lugar con permiso de escritura para almacenar los datos, fuera del área accesible desde la web.

Activa PHP y SSL desde el panel del proveedor de alojamiento. No necesitas usar SSH, npm ni Composer. Si el alojamiento solo sirve archivos estáticos y no ejecuta PHP, elige el paquete con API externa.

### Qué archivos subir

Descomprime el ZIP en tu equipo. Abre el gestor de archivos del alojamiento o un programa de transferencia de archivos (preferiblemente FTPS o SFTP con cifrado). No sobrescribas las páginas que ya tienes: crea una carpeta nueva, por ejemplo `contact`, y **sube todos los archivos y carpetas descomprimidos**.

Ejemplo:

```text
public_html/
  contact/
    index.html      ← formulario
    setup.php       ← configuración inicial
    mail/           ← funciones de correo
    …               ← todos los demás archivos incluidos
```

Conserva en tu equipo el ZIP original, el JSON editable, la clave de configuración anotada y las contraseñas. **No los subas ni los dejes accesibles en Internet.** Puedes usar la cuenta o el contrato de alojamiento que ya tengas.

En Exportar, abre la guía de instalación detallada, o abre el archivo `install.html` incluido en el ZIP desde el navegador. La guía te permite seguir una lista de cinco pasos. El campo de URL te ayuda a generar las direcciones correspondientes a tu propio sitio; no verifica automáticamente el servidor.

![Pasos de instalación y URL](images/install-en.png)

## 4. Completa la configuración inicial

Si has instalado el formulario en `https://example.org/contact/`, abre `https://example.org/contact/setup.php` en el navegador. Sustituye example.org por tu dominio.

1. Comprueba que PHP y el lugar de almacenamiento sean adecuados según el resultado que aparece.
2. Introduce la clave de configuración que guardaste al descargar.
3. Selecciona cómo se guardarán las respuestas. Para empezar, recomendamos CSV, un archivo que también puedes abrir en una hoja de cálculo.
4. Si necesitas correos de notificación, introduce el destinatario. Si no, selecciona «Sin correo». Si eliges el modo de solo correo, debes configurar un método de envío.

**Las respuestas, los adjuntos y la configuración deben guardarse en un lugar que no se pueda abrir directamente desde la web.** Si alojas varios sitios en el mismo servidor, verifica que el directorio no sea accesible mediante ninguna de sus direcciones. Si tienes dudas, consulta a tu proveedor de alojamiento antes de continuar.

## 5. Configura el correo si lo necesitas

| Opción | Cuándo elegirla |
| --- | --- |
| Alojamiento web (PHP mail) | Si tu proveedor tiene el servicio de envío de correo de PHP. |
| SMTP externo | Si tu proveedor de correo te ha facilitado el servidor, nombre de usuario y datos de acceso. |
| Sin correo | Si solo quieres guardar las respuestas. |

Para SMTP, sigue las instrucciones del proveedor y elige el puerto 587 con STARTTLS o el puerto 465 con TLS implícito. Introduce las contraseñas únicamente en la página de configuración inicial. Las credenciales se almacenan sin cifrar fuera de la carpeta pública.

![Configuración inicial: elegir el método de envío de correo](images/setup-en.png)

Pulsa la opción para enviar un correo de prueba al administrador y comprueba tu buzón. Este botón envía solamente un mensaje de prueba al administrador. Si no llega, revisa también la carpeta de spam.

**[Guía de correo y cómo evitar que llegue a spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=es)**

![Comprobaciones si un mensaje no llega](images/mail-help-en.png)

## 6. Reduce los envíos no deseados con Turnstile

Cloudflare Turnstile es un sistema que ayuda a reducir las consultas no deseadas y los envíos masivos automáticos. Si usas respuestas automáticas, debes configurarlo. Puedes usarlo aunque no administres tu dominio mediante Cloudflare.

### Obtén las dos claves

1. Inicia sesión en el [panel de Cloudflare](https://dash.cloudflare.com/) o crea una cuenta si no tienes una.
2. Abre Turnstile y selecciona **Add widget (Añadir widget)**.
3. Introduce un nombre (por ejemplo, «Formulario de contacto»). Si tu sitio está dirigido a zonas fuera de China, selecciona la región **Rest of World**.
4. Registra el nombre de dominio donde alojarás el formulario. Si lo instalas en `https://example.org/contact/`, introduce `example.org`, sin `https://` ni `/contact/`.
5. En general, elige el modo **Managed (Gestionado)** y pulsa **Create (Crear)**.
6. Conserva la **Site key (clave de sitio)** y la **Secret key (clave secreta)** que aparecen. No publiques la clave secreta.

Para consultar las pantallas y las instrucciones más recientes, visita la [guía oficial de configuración de Cloudflare](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/).

### Configúralo en el formulario

Abre la sección «Cloudflare Turnstile / Webhook» al final de la configuración inicial e introduce cada clave en su campo. Si no utilizas Webhook, deja su campo vacío.

![Campos para las dos claves de Turnstile](images/turnstile-en.png)

Haz un envío de prueba en el formulario real y comprueba que se acepta correctamente. Las [claves de prueba oficiales](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) sirven solo para pruebas aisladas y con el correo desactivado; no detectan bots reales. Para tu formulario público, utiliza las claves de tu propio widget.

## 7. Publica tu formulario

Confirma que el almacenamiento sea privado, marca la casilla correspondiente y guarda la configuración. Al terminar, la página de configuración inicial deja de estar disponible (devuelve 404).

Abre la URL del formulario (por ejemplo, `https://example.org/contact/index.html`) y envía una única respuesta ficticia para comprobar que se guarda y que, si procede, llega el correo. Si usas respuesta automática, introduce una dirección de correo que tú administres y verifica que puedes recibirla.

![Ejemplo de formulario en un teléfono](images/mobile-en.png)

Tras verificar el funcionamiento, elimina `setup.php`. Ya puedes compartir la URL del formulario en tu página o en redes sociales. No muevas los CSV de respuestas ni otros datos privados a la carpeta pública.

## Mostrar solo los campos en una web existente

En Exportar, abre Insertar en una página existente y elige **Solo campos (sin marco exterior)**. Se ocultan el título, la portada, el fondo, el marco y la sombra, de modo que se ve el fondo de la página. El formulario ocupa el ancho disponible y hereda la tipografía básica. Se conservan las etiquetas, campos, botón de envío, validación y confirmación; los colores de campos y botones respetan el diseño configurado.

Elige Conservar el diseño completo si también quieres el título, la portada y el marco. La página independiente no cambia.

[Probar las dos apariencias en el ejemplo](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=es)

| Solo campos (sin marco) | Diseño completo |
| --- | --- |
| ![Solo campos (sin marco)](images/embedded-fields-en.png) | ![Diseño completo](images/embedded-design-en.png) |

![Elegir el modo de visualización en Exportar](images/embed-settings-en.png)

## Si algo no funciona

| Problema | Qué comprobar primero |
| --- | --- |
| No abre la página del formulario | La URL, el destino de subida y los ajustes PHP y HTTPS. |
| La configuración inicial no avanza | La clave de configuración, la versión de PHP y el lugar de almacenamiento. |
| El correo no llega | La dirección de destino, la carpeta de spam y la [guía de correo y cómo evitar que llegue a spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=es). |
| No se puede enviar una respuesta | HTTPS, fechas de apertura, campos obligatorios, Turnstile y tamaño de adjuntos. |

Para conocer las medidas de seguridad y el tratamiento de respuestas y datos personales, consulta [Límites de seguridad](../SECURITY.es.md).

## Requisitos detallados e integración (para desarrolladores)

<details>
<summary>Entorno del servidor, API externa, integración y detalle de los errores</summary>

La versión PHP requiere PHP 8.2 o superior (sessions, mbstring, fileinfo), HTTPS, un área con permiso de escritura fuera de toda raíz pública y una URL directamente asociada a un directorio real. Verifica que PHP se ejecuta y no se sirve como texto. Para alojamiento estático, usa la versión con API externa, que incluye su propio `install.html`. Tanto la página del formulario como el endpoint deben usar HTTPS; una página HTTP insegura no recoge ni envía respuestas. El receptor se encarga del almacenamiento, notificaciones, autenticación y seguridad.

No reutilices una carpeta para otra exportación: puede heredar la configuración privada, destino y contador de respuestas del formulario anterior. Crea una nueva carpeta. Haz copias de seguridad y retira de forma segura la instalación anterior. Si pierdes la clave de configuración antes del proceso inicial, vuelve a generar el ZIP, o usa la opción de descargar el mismo ZIP para conservar la clave vigente.

En alojamientos compartidos donde varias raíces están anidadas en `public_html`, el almacenamiento se coloca por encima del `public_html` más externo. Verifica que no sea accesible a través de ningún alias. Si actualizas desde una versión anterior que almacenaba datos en el padre de la raíz anidada, la configuración no continúa y muestra `storageMigration` hasta que el administrador traslade el directorio privado fuera de todas las raíces públicas. Haz una copia de seguridad; no borres ni sobrescribas datos.

El CSV se guarda en una carpeta privada `.portable-…`; quizá debas mostrar archivos ocultos. Al enviar una respuesta ficticia, verifica que el CSV aumente exactamente una fila. En WordPress, un administrador de confianza puede usar un bloque de HTML personalizado con permiso para guardar scripts. Inserta el script/iframe dentro del body en la posición deseada, no en head ni dentro de otro formulario. Ajusta el alto del iframe a tu sitio. Consulta el [contrato de ejecución y datos (para desarrolladores)](CONTRACT.es.md).

### Detalle de los errores

| Síntoma | Acción |
| --- | --- |
| Falta una extensión | Activa mbstring y fileinfo. Usa PDO SQLite o PDO MySQL para la base de datos correspondiente. Activa cURL para Turnstile y webhooks. |
| Error 503 o de carpeta privada | Comprueba raíz de documentos, open_basedir, propiedad y permisos del directorio padre privado. Nunca uses 777 ni muevas datos a la raíz web. Si el alojamiento no puede cumplir este requisito, usa el paquete estático con una API de confianza. |
| 403 / petición rechazada | Comprueba HTTPS, cookies, clave de configuración, horas de inicio y fin, Turnstile y caducidad de sesión. Tras comprobar si existe un registro, recarga para obtener un token nuevo. |
| 409 o 429 | Comprueba el límite total, el bloqueo de configuración o la ventana de peticiones de diez minutos. |
| 422 | Comprueba los valores obligatorios, intervalos enteros, listas de opciones y tamaño de archivo. Revisa los límites de subida, post_max_size y max_input_vars del servidor. |
| No llega correo | Comprueba el delivery.log privado, remitente permitido, credenciales SMTP y puerto. Un error posterior al almacenamiento no vuelve a intentar enviar el mensaje. |

Cambiar credenciales y borrar datos requiere acceder a archivos privados. No borres archivos de configuración a la ligera para reconfigurar una instalación ya cerrada. En caso de error de correo, revisa delivery.log en el almacenamiento privado. Los campos Reply-To son opcionales y sólo redirigen las respuestas de las notificaciones al administrador.

</details>
