# Portable Form Builder

[English](README.md) · [日本語](README.ja.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [한국어](README.ko.md) · Español · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md)

**[Crear un formulario ahora en el editor en línea](https://takumi-dev.github.io/portable-form-builder/?ui=es)**

[Sitio oficial](https://takumi-dev.github.io/portable-form-builder/site/?lang=es) · [Probar un formulario integrado](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=es) · [Manual ilustrado](https://takumi-dev.github.io/portable-form-builder/site/guide/es.html)

Elige un diseño, cambia las preguntas, los colores y la distribución y descarga el formulario listo para instalar en formato ZIP. El editor en línea es totalmente funcional: no requiere registro, instalación de programas ni compilación en tu equipo. La exportación no publica el formulario; decides dónde alojarlo.

**Diseña con libertad, exporta todo y aloja donde quieras.**

Crea formularios de contacto, reservas, solicitudes y cuestionarios de varios pasos en el navegador. Conserva una copia editable para cambiarla más adelante. No hay límites de exportación ni marcas obligatorias. Las respuestas de los visitantes se guardan en tu propio alojamiento web.

## Usar el editor en tu propio ordenador (versión descargable)

Puedes utilizar el editor localmente, en lugar de abrir la versión en línea.

1. [Descarga el ZIP listo para usar](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip).
2. Descomprime el archivo ZIP descargado.
3. Haz doble clic en `index.html` de la carpeta extraída para abrirlo en el navegador.

No necesitas instalar Node.js ni npm, ni escribir comandos. Este ZIP contiene el propio editor. Para instalar un formulario creado, descarga el ZIP de instalación correspondiente desde **Exportar**.

## Qué puedes hacer

- **Personaliza el diseño.** Ajusta los campos, espacios, colores, tipografía y apariencia en móvil. Empieza con 84 diseños, o [añade, importa y guarda tus propias plantillas reutilizables](https://takumi-dev.github.io/portable-form-builder/site/templates/es.html).
- **Úsalo en tu página web.** Descarga la carpeta del formulario, súbela a tu servidor o intégrala en una página que ya tengas, sin sobrescribirla. [INSTRUCCIONES de creación e instalación](https://takumi-dev.github.io/portable-form-builder/site/install/es.html).
- **Controla tus datos.** Puedes recibir por correo las respuestas de un formulario instalado o guardarlas en una base de datos MySQL, en un archivo CSV o en SQLite. Al alojarlo en tu propio servidor, puedes mantener el control de los datos con una configuración segura.
- Crea formularios con preguntas que aparecen según las respuestas, cálculos automáticos, pantalla de confirmación, archivos adjuntos y avisos por correo, sin límites de exportación.
- Puedes elegir entre nueve idiomas para el editor y para las indicaciones del formulario: inglés, japonés, chino simplificado y tradicional, coreano, español, francés, alemán y portugués de Brasil. Cada idioma se ajusta por separado y no traduce automáticamente tus preguntas ni los textos de las plantillas existentes.

## Capturas de pantalla (interfaz en inglés)

![Editor de escritorio](docs/images/editor-en.png)

| Vista previa móvil | Descargar ZIP de instalación | Configuración inicial |
| --- | --- | --- |
| ![Vista previa móvil](docs/images/mobile-en.png) | ![Exportación del ZIP](docs/images/export-en.png) | ![Asistente de configuración inicial](docs/images/setup-en.png) |

[Manual de uso del editor](https://takumi-dev.github.io/portable-form-builder/site/guide/es.html) · [Guía paso a paso de creación e instalación](https://takumi-dev.github.io/portable-form-builder/site/install/es.html) · [Seguridad y privacidad](https://takumi-dev.github.io/portable-form-builder/site/security/es.html) · [Guía de correo y cómo evitar que llegue a spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=es)

## Mostrar solo los campos en una web existente

En Exportar, abre Insertar en una página existente y elige **Solo campos (sin marco exterior)**. Se ocultan el título, la portada, el fondo, el marco y la sombra, de modo que se ve el fondo de la página. El formulario ocupa el ancho disponible y hereda la tipografía básica. Se conservan las etiquetas, campos, botón de envío, validación y confirmación; los colores de campos y botones respetan el diseño configurado.

Elige Conservar el diseño completo si también quieres el título, la portada y el marco. La página independiente no cambia.

[Probar las dos apariencias en el ejemplo](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=es)

| Solo campos (sin marco) | Diseño completo |
| --- | --- |
| ![Solo campos (sin marco)](docs/images/embedded-fields-en.png) | ![Diseño completo](docs/images/embedded-design-en.png) |

## Plantillas

Hay 84 diseños editables, 80 de ellos con fotografías. Filtra por sector, finalidad e idioma del formulario, prueba una plantilla y aplica solo el diseño o sustituye todo el formulario. Cada plantilla conserva su idioma original; puedes personalizar el texto.

**[Galería de plantillas interactiva](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=es)** · [Guía de fotografías y plantillas](https://takumi-dev.github.io/portable-form-builder/site/templates/es.html)

![Explorador de plantillas](docs/images/templates-en.png)

| Consulta empresarial | Inscripción a una conferencia |
| --- | --- |
| ![Plantilla de formulario de consulta empresarial](docs/images/template-1-en.png) | ![Plantilla de formulario de inscripción a una conferencia](docs/images/template-2-en.png) |

## Cómo publicarlo en tu sitio

1. Abre el editor, elige una plantilla y modifica las preguntas, colores y diseño. Comprueba cómo se verá en un teléfono; la vista previa no envía respuestas.
2. Guarda una copia editable. En **Exportar**, elige la opción de alojamiento web y descarga el ZIP. Anota la clave de configuración y guárdala de forma segura.
3. Descomprime el ZIP en tu equipo. En el alojamiento, crea una carpeta nueva (por ejemplo, `contact`) y sube todos los archivos descomprimidos. Puedes utilizar la cuenta que ya tienes. No subas el ZIP original, la clave, el archivo de diseño ni las contraseñas.
4. Abre `setup.php` desde el navegador, introduce la clave y selecciona dónde se guardarán las respuestas. Configura las notificaciones solo si las necesitas. Puedes configurar Turnstile para reducir los envíos no deseados.
5. Comprueba que el formulario funcione con una respuesta ficticia y, una vez verificada la instalación, comparte el enlace.

La [guía de instalación con capturas de pantalla](https://takumi-dev.github.io/portable-form-builder/site/install/es.html) explica cada paso, incluidos alojamiento, correo, spam y configuración de Turnstile.

Antes de aceptar respuestas reales, verifica que el sitio use HTTPS, que los datos guardados no se puedan abrir directamente desde Internet y que las medidas de protección contra abusos funcionen correctamente. [Límites de seguridad](https://takumi-dev.github.io/portable-form-builder/site/security/es.html).

## Entornos probados

Durante el desarrollo se comprobaron los siguientes entornos:

- **Tamaños de pantalla y navegadores:** Pantallas de ordenador y móvil en Chrome, Firefox y Safari de Mac; pruebas automáticas también con Chromium, Firefox y WebKit.
- **Alojamiento:** Instalación en alojamiento compartido con HTTPS y pruebas con PHP 8.2–8.5, Apache y nginx/PHP-FPM.
- **Guardar las respuestas:** Archivos CSV, SQLite, MySQL y MariaDB.
- **Integración en páginas existentes:** HTML, WordPress, Bootstrap y Tailwind.
- **Compilación del código fuente (para desarrolladores):** Compilación y pruebas automáticas superadas con Node.js 22.23.4 y 26.15.1; también se probó la versión 24 con GitHub Actions. Consulta la [guía para desarrolladores](docs/LOCAL.es.md) para más detalles.

Prueba la instalación y el envío de respuestas en tu propio alojamiento antes de recibir datos reales.

Si encuentras un problema, [abre un Issue](https://github.com/takumi-dev/portable-form-builder/issues) e indica el navegador, la versión de PHP y los pasos para reproducirlo. No incluyas respuestas reales ni credenciales. Informa de vulnerabilidades en privado siguiendo [Límites de seguridad](https://takumi-dev.github.io/portable-form-builder/site/security/es.html).

## Para desarrolladores

<details>
<summary>Ejecución local, integración en sitios existentes, API y referencias técnicas</summary>

### Compilar desde el código fuente (para desarrolladores)

Estos pasos sirven para modificar el código fuente y compilar el editor. No hacen falta para usar la versión descargable ya preparada.

1. En el [repositorio de GitHub](https://github.com/takumi-dev/portable-form-builder), selecciona Code → Download ZIP y descomprime el código o ejecuta `git clone https://github.com/takumi-dev/portable-form-builder.git`.
2. Instala la versión LTS (soporte a largo plazo) desde el [sitio oficial de Node.js](https://nodejs.org/). Normalmente incluye npm.
3. Abre una terminal (por ejemplo, PowerShell en Windows) y comprueba la instalación:

   ```sh
   node -v
   npm -v
   ```

4. En la terminal, entra en la carpeta del proyecto que contiene `package.json` y ejecuta:

   ```sh
   npm ci
   npm run build
   ```

5. Al terminar, abre el archivo generado `dist/index.html` en el navegador o sirve `dist/` mediante HTTPS. Consulta la [guía de desarrollo local y Docker](docs/LOCAL.es.md).

La exportación HTML/CSS/JavaScript incluye un backend PHP opcional para alojar por cuenta propia, con CSV, SQLite, MySQL y notificaciones. También está disponible el modo estático para un endpoint HTTPS propio.

Sube los archivos extraídos a una ruta HTTPS del mismo origen, por ejemplo `contact/`. Añade esto al body de la página, no dentro de otro formulario:

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

Puedes usar `data-mode="shadow"` para aislar el CSS del sitio, elegir la herencia de estilos o utilizar un iframe o PHP include. El modo API estático envía multipart/form-data; el endpoint debe encargarse de validación, protección contra abusos, limitación de peticiones, almacenamiento y notificaciones. No incluyas secretos de API en la URL, el editor ni el JSON del proyecto.

[Contrato de ejecución](docs/CONTRACT.es.md) · [Esquema JSON versión 1](src/schema.json) · [Reglas de creación de plantillas (para desarrolladores)](docs/TEMPLATE-AGENT.es.md) · [Registro de cambios](CHANGELOG.es.md)

</details>

El código propio del proyecto utiliza la licencia MIT. Los componentes de terceros conservan sus propias licencias. Conserva los avisos de copyright y las licencias aplicables al redistribuir. [MIT](LICENSE) · [Licencias de terceros](docs/THIRD-PARTY.es.md) · [PHPMailer (LGPL-2.1)](vendor/mail/LICENSE).

En un proyecto npm, ejecuta `npm install portable-form-builder` y abre `node_modules/portable-form-builder/dist/index.html` en el navegador. No hace falta compilar: el paquete contiene archivos web ya compilados, no una API JavaScript de importación.
