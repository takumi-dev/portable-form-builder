# Cómo utilizar tus formularios de forma segura

[English](SECURITY.md) · [日本語](SECURITY.ja.md) · [简体中文](SECURITY.zh-Hans.md) · [繁體中文](SECURITY.zh-Hant.md) · [한국어](SECURITY.ko.md) · Español · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · [Português (Brasil)](SECURITY.pt-BR.md)

Portable Form Builder permite a quien crea un formulario elegir dónde guardar las respuestas y los datos personales y gestionarlos por su cuenta. No existe ningún mecanismo por el que el desarrollador reciba los diseños o las respuestas.

## ¿Dónde se guardan los datos?

| Datos | Lugar de almacenamiento o envío |
| --- | --- |
| Diseño del formulario | Navegador donde se edita o archivo JSON de edición guardado por el usuario |
| Respuestas y archivos adjuntos | Servidor, base de datos, correo electrónico o API externa que configures |
| Credenciales de correo y base de datos | Ubicación indicada en la configuración inicial de la versión PHP, sin acceso directo desde la web |

Para probar solamente un diseño no hace falta preparar un destino real de envío. Si utilizas una API externa o Turnstile, habrá comunicación con esos servicios según tu configuración.

## Medidas de seguridad incluidas de serie

- Recepción por HTTPS: no se aceptan respuestas en páginas HTTP públicas sin cifrar.
- Protección de la configuración inicial: se requiere la clave que se genera al descargar. La pantalla de configuración inicial se bloquea una vez completada.
- Protección de las respuestas: la versión PHP guarda respuestas y adjuntos fuera de la carpeta pública. El servidor también valida los datos introducidos.
- Protección contra envíos no deseados: tokens de envío de un solo uso, prevención de envíos duplicados y límites de solicitudes por IP, entre otras medidas. También se puede configurar Cloudflare Turnstile.
- Envío de correo: al utilizar SMTP externo se cifra la comunicación y se verifican los certificados.

## Qué comprobar antes de publicar

1. Comprueba que la URL del formulario se abre con HTTPS.
2. Conserva la clave de configuración inicial en un lugar seguro y elimina `setup.php` tras completar la configuración.
3. Comprueba que no se puede acceder directamente a la ubicación de las respuestas desde un navegador web.
4. Prueba el almacenamiento, las notificaciones y las respuestas automáticas con datos ficticios. Configura la protección contra envíos no deseados si es necesario.
5. Define quién puede consultar las respuestas, durante cuánto tiempo se conservan y cómo se eliminan y se hacen copias de seguridad.

Consulta la [guía de instalación con capturas de pantalla](docs/INSTALL.es.md) para conocer los pasos concretos.

## Precauciones al tratar datos personales

- Los archivos y las credenciales se almacenan sin cifrar en el servidor. Configura los permisos de acceso adecuados. No hay una pantalla específica de gestión de respuestas ni eliminación automática según el plazo de conservación.
- En ordenadores compartidos no dejes diseños en el navegador. Desactiva el guardado de borradores de las respuestas en formularios que traten información confidencial.
- Si las fotos o logotipos contienen metadatos, como ubicación o nombre del autor, elimínalos antes de importarlos.
- Se comprueban el formato y el tamaño de los archivos adjuntos, pero no se analizan en busca de virus ni se ponen en cuarentena. Desactiva los adjuntos si es necesario o realiza las comprobaciones por separado.
- Si utilizas la versión con API externa, la validación, el almacenamiento y el control de acceso a las respuestas se realizan en el receptor.
- Al comunicar errores o problemas de seguridad, no incluyas respuestas reales ni credenciales.

## Si encuentras una vulnerabilidad

Comunica los errores generales mediante [Issues](https://github.com/takumi-dev/portable-form-builder/issues). Para informar de problemas de seguridad, utiliza la opción privada "Report a vulnerability" de la [página Security de GitHub](https://github.com/takumi-dev/portable-form-builder/security) cuando esté disponible. Si no lo está, solicita una vía de contacto privada sin publicar los detalles en un issue. Utiliza únicamente datos ficticios para reproducir el problema.

## Implementación de seguridad y detalles de instalación (para desarrolladores)

<details>
<summary>Especificaciones técnicas y precauciones del editor, PHP y API externa</summary>

### Editor

Carga únicamente archivos de proyectos de confianza. La importación valida el esquema v1, los identificadores de campo, el orden de dependencias, la codificación de las imágenes y el CSS restringido. Los rótulos se escapan. El HTML sin procesar, los atributos de eventos, los scripts arbitrarios, las imágenes remotas y las hojas de estilo arbitrarias quedan fuera del formato de proyecto. Los atributos y textos personalizados deben revisarse en el contexto del sitio de destino. Los formularios importados no controlan la URL de salida, las credenciales del servidor ni la configuración de destinatarios.

Las fotos y logotipos aportados por el usuario conservan sus bytes originales. Elimina datos privados de ubicación, autoría y otros metadatos antes de importarlos. Comprobar la cabecera de una imagen no demuestra que sea fiable.

El editor guarda automáticamente el diseño en el almacenamiento local. La vista previa no necesita ningún endpoint activo. Borra los diseños guardados en dispositivos compartidos. Los borradores opcionales usan el almacenamiento de sesión del visitante y excluyen archivos, firmas y filas repetidas. No habilites borradores para datos sensibles: cualquier script del mismo origen podría leerlos. Considera públicos el HTML y JavaScript exportados, el JSON del proyecto, los textos de las plantillas, los diccionarios de direcciones y las URL de API. El formulario exportado debe servirse desde un origen HTTPS seguro; una página pública HTTP insegura muestra un aviso y no recibe respuestas. Esto no sustituye la configuración de HTTPS ni la elección de un alojamiento de confianza.

### Despliegue PHP

- Se requiere HTTPS y un directorio privado con permiso de escritura fuera de la raíz de documentos. PHP no puede deducir alias de alojamiento independientes ni otros inquilinos del servidor. Compruébalos antes de configurar. No concedas permisos de escritura al grupo ni al resto de usuarios en el directorio padre de la raíz de documentos; el directorio privado debe ser accesible solo por su propietario. Las rutas inseguras deben provocar un rechazo seguro, incluso en modo solo correo. Desactiva la visualización de errores de PHP en la configuración del servidor.
- Al descargar se genera una clave de configuración de un solo uso. La definición PHP contiene su hash SHA-256. La página de configuración exige un token de sesión y una clave coincidentes antes de cambiar la configuración o enviar un correo de prueba. Un archivo de configuración bloquea la página. Elimina setup.php después de una prueba satisfactoria. No reutilices una carpeta con configuración privada anterior.
- El endpoint dispone de cookies de sesión, tokens de un solo uso limitados, un campo trampa (honeypot), un límite por IP respaldado en archivos y Turnstile opcional. La respuesta automática requiere Turnstile. La verificación de Turnstile es del lado del servidor. Usa una clave de sitio restringida al host previsto. Estos controles deben probarse en el entorno de despliegue real. No confíes en cabeceras de reenvío arbitrarias.
- PHP valida de forma independiente, ignora las respuestas de campos ocultos o deshabilitados y vuelve a calcular los totales enteros. Los valores SQL usan parámetros vinculados. Considera no fiables los datos almacenados y el CSV; al importarlo a una hoja de cálculo trátalo como texto. Los archivos locales contienen texto sin cifrar. Define políticas de acceso, conservación, eliminación y copias de seguridad antes del despliegue.
- Incluso si las comprobaciones de tipo MIME y tamaño dan resultado positivo, los archivos subidos siguen sin ser de confianza. Los datos binarios se guardan fuera de la raíz web o se envían como adjuntos. No hay análisis antimalware, saneamiento documental ni flujo de cuarentena. Desactiva los campos de archivo cuando estos controles sean necesarios.
- La configuración de webhooks es del lado del servidor. Las peticiones se limitan a HTTPS, IPv4 pública, dirección fijada, puerto 443 y sin redirecciones. Bloquea por separado el tráfico saliente innecesario. Usa solo un receptor controlado. SMTP exige un host IPv4 público y STARTTLS verificado en el puerto 587 o TLS implícito en 465. Si se elige entrega local, las credenciales SMTP se excluyen de la configuración guardada. Reply-To es opcional y solo se usa en notificaciones al administrador. El operador configura MySQL; comprueba antes de usarlo que el alojamiento protege el transporte hacia la base de datos.
- Un contador bloqueado serializa la aceptación. El almacenamiento, el envío de notificaciones y el contador no son una única transacción. Revisa delivery.log tras los errores. No hay cola, garantía de entrega exactamente una vez ni reparación automática de registros parcialmente escritos. Prueba las interrupciones de proceso y la concurrencia elevada antes de depender de un cupo estricto.
- Los espacios de nombres y Shadow DOM son herramientas de aislamiento visual. Para páginas contenedoras no fiables, aísla el formulario en un origen protegido de forma independiente, con una política frame-ancestors adecuada, y comprueba las cookies. El paquete de API externa delega toda la seguridad y la autorización en el receptor.

</details>

## Referencias para revisión

[OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [OWASP: carga de archivos](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [OWASP SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [Validación de Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Filtros de validación de PHP](https://www.php.net/manual/en/filter.constants.validation.php)
