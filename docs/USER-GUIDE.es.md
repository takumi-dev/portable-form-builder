# Primeros pasos con Portable Form Builder

[English](USER-GUIDE.md) · [日本語](USER-GUIDE.ja.md) · [简体中文](USER-GUIDE.zh-Hans.md) · [繁體中文](USER-GUIDE.zh-Hant.md) · [한국어](USER-GUIDE.ko.md) · Español · [Français](USER-GUIDE.fr.md) · [Deutsch](USER-GUIDE.de.md) · [Português (Brasil)](USER-GUIDE.pt-BR.md)

Crea un formulario de contacto, reserva o inscripción para tu propio sitio web. Esta guía te acompaña paso a paso para crear un formulario de inscripción a una clase de prueba, guardarlo y publicarlo.

**[Abrir el editor de formularios](https://takumi-dev.github.io/portable-form-builder/?ui=es)**

No necesitas instalar nada ni crear una cuenta. Puedes editar y descargar un formulario real directamente desde la demostración en línea. Diseñar un formulario no lo publica ni empieza a aceptar respuestas.

## 1. Empieza con una plantilla

1. Selecciona Español en el selector de idiomas en la parte superior de la pantalla.
2. Abre **Plantillas** y explora por sector o finalidad. Una plantilla de reservas o inscripciones es un buen punto de partida.
3. Selecciona una plantilla y prueba los campos de entrada. Puedes cambiar a la vista del teléfono. Nada de lo que introduzcas se enviará.
4. Elige **Reemplazar formulario** para comenzar con las preguntas y ajustes de la plantilla. Para conservar tus preguntas actuales, elige **Mis campos → Aplicar diseño**.

![Selector de plantillas](images/templates-en.png)

Para buscar un punto de partida visual, consulta la [galería de plantillas con fotos](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=es).

![Ejemplo de formulario de consulta empresarial](images/template-1-en.png)

## 2. Añade y organiza las preguntas

El panel izquierdo muestra los tipos de campos, el área central muestra el formulario y el panel derecho contiene los ajustes del elemento seleccionado. En una pantalla estrecha, usa los botones de añadir y de ajustes en la parte superior para abrir los paneles laterales.

![Editor con paneles de campos, formulario y ajustes](images/editor-en.png)

1. Abre **Campos** y arrastra un campo de texto al formulario.
2. Selecciona el nuevo campo en el centro e introduce «Nombre» en el ajuste **Etiqueta**. La etiqueta es la pregunta que verán los visitantes.
3. Activa **Obligatorio** si los visitantes deben responder. Añade un campo de correo electrónico para datos de contacto y, si lo necesitas, un texto de ejemplo.
4. Añade un campo de selección o de opción única. Ponle la etiqueta «Horario preferido» e introduce «Mañana» y «Tarde» en líneas separadas en **Opciones**.
5. Añade campos de fecha, número y párrafo para la fecha solicitada, el número de participantes y las preguntas adicionales.

| Campo | Uso habitual |
| --- | --- |
| Texto, Párrafo | Nombre o respuestas libres; el párrafo sirve para textos más largos |
| Correo electrónico, Teléfono | Datos de contacto |
| Selección, Opción única | Elegir una opción |
| Casilla de verificación | Aceptación o confirmación |
| Fecha, Hora, Número | Fechas y cantidades |
| Subir archivo, Firma | Adjuntos o firmas manuscritas (configura también el almacenamiento) |
| Sección, Nota, Separador, Salto de página | Organizar y explicar grupos de preguntas |

Arrastra los campos para cambiar su orden o utiliza las flechas del panel derecho. Duplica un campo para crear una pregunta parecida. Selecciona y elimina los campos que no necesites. Deshaz errores con la barra de herramientas o Ctrl / ⌘ + Z. Al recargar se pierde el historial de edición, por lo que conviene guardar con frecuencia.

## 3. Personaliza el diseño y la vista móvil

Abre **Diseño** para ajustar los colores generales, fuentes, espaciado, radio de esquinas y anchura del formulario. Selecciona directamente el encabezado o el botón de envío en el centro para personalizar ese elemento concreto.

- La anchura de los campos utiliza doce columnas: 12 es el ancho completo, 6 es la mitad y 4 es un tercio. En ordenador, por ejemplo, puedes colocar dos campos cortos uno al lado del otro.
- Selecciona la portada y usa **Elegir foto** o **Subir portada** para reemplazar la imagen. Ajusta su posición y distribución y haz que el texto superpuesto sea legible. Las imágenes propias pueden ser JPEG, PNG o WebP, de hasta 1 MB cada una.
- Para reutilizar la apariencia de un campo, usa **Copiar estilo → Pegar estilo**. Se conserva la anchura del campo de destino.

Usa los botones de ordenador, tableta y móvil para comprobar cómo se ve el formulario en cada tamaño. Una única columna suele ser más cómoda en los teléfonos. Ajusta las anchuras y estilos de cada dispositivo de manera independiente.

![Vista previa con ancho de teléfono](images/mobile-en.png)

## 4. Muestra preguntas solo cuando hagan falta

Por ejemplo, añade «Otro» a las opciones de horario preferido y muestra una pregunta adicional solo cuando alguien seleccione esa opción.

1. Añade un campo de párrafo después de Horario preferido y ponle la etiqueta «Indica tu horario preferido».
2. Selecciona este campo, abre **Condiciones** y pulsa **Añadir condición**.
3. Usa el ID del campo que se muestra junto a Horario preferido, selecciona el operador de igualdad (=) e introduce «Otro» como valor. Debes reproducir exactamente el texto de la opción.
4. Abre la vista previa, alterna entre Mañana y Otro y comprueba que la pregunta adicional solo aparezca cuando corresponda.

El campo al que hace referencia una condición debe aparecer antes en el formulario. Si un campo tiene varias condiciones, elige all (deben cumplirse todas) o any (debe cumplirse al menos una).

## 5. Calcula un total a partir de una respuesta

Por ejemplo, muestra un total estimado para una clase que cuesta 15 USD por participante.

1. Añade un campo numérico llamado «Participantes», con un mínimo de 1 y un máximo de 6.
2. Añade después un campo de **Cálculo** y ponle la etiqueta «Total estimado (USD)».
3. En el panel derecho, selecciona como fuente el ID del campo Participantes. Establece × en 15 y + en 0.
4. En la vista previa, introduce 2 participantes y verifica que el valor calculado sea 30.

El cálculo toma un valor numérico anterior, lo multiplica por el factor elegido y suma una constante. Los cálculos no procesan pagos, y los formularios de reserva no reservan automáticamente plazas ni horarios.

## 6. Revisa el proceso de envío

Abre **Configuración** y comprueba lo siguiente:

- **Idioma**: controla los botones y mensajes estándar que ven los visitantes. El idioma del editor es un ajuste aparte. Tus rótulos y encabezados, así como el contenido de las plantillas, no se traducen automáticamente.
- **Mostrar confirmación**: añade una pantalla de confirmación antes de enviar. Edita los encabezados y descripciones de las pantallas de confirmación, éxito y error como necesites.
- **Notificaciones**: edita el asunto y texto del correo al administrador y la respuesta automática. Los destinatarios reales y el método de envío se configuran durante la instalación.
- **Disponibilidad**: configura la hora de inicio, la hora de fin y el límite de envíos. Las fechas y horas usan la zona horaria Asia/Tokyo indicada en el editor. Un límite de 0 significa ilimitado.

Abre la vista previa para probar campos obligatorios sin responder, distintas respuestas, pantallas de confirmación y finalización y la apariencia en teléfonos. La vista previa no envía correos reales ni registra respuestas. Vuelve a probar en tu propio alojamiento antes de aceptar datos reales.

## 7. Guarda tu trabajo

Abre el menú superior izquierdo y elige **Guardar JSON**. Conserva el archivo en tu equipo. Para volver y seguir editándolo, elige **Importar JSON** desde ese mismo menú.

Un archivo JSON contiene las preguntas, el diseño y la configuración del formulario. Es un proyecto editable, no un archivo de respuestas de visitantes ni el ZIP destinado a instalarlo. El navegador también guarda automáticamente el proyecto actual, pero puede perderse si borras los datos del navegador o cambias de dispositivo. Conserva una copia JSON de tus trabajos importantes.

Si ves un aviso sobre el guardado automático, mantén abierta la página y utiliza el botón **Guardar JSON** de ese aviso para conservar el trabajo en curso.

### Crea tu propia plantilla

En el caso de formularios que vas a reutilizar, abre **Plantillas → + Añadir plantilla** y elige **Formulario actual**. Asigna un nombre fácil de identificar, selecciona su sector y finalidad y pulsa **Guardar en Mis plantillas**.

Abre Mis plantillas para volver a utilizarla. También puedes importar una plantilla desde un archivo JSON creado por otra persona. Consulta la [guía para crear y reutilizar plantillas](TEMPLATES.es.md).

## 8. Descarga los archivos para tu página web

Selecciona **Exportar** en la parte superior de la pantalla.

![Diálogo para exportar el ZIP de instalación](images/export-en.png)

Para tu primer formulario, elige **Alojamiento web · PHP**. Funciona en alojamientos compatibles con PHP 8.2 o superior y HTTPS, con almacenamiento privado con permiso de escritura para los datos recibidos. Pulsa **Descargar ZIP** y conserva la clave de configuración que se muestra al descargar en un lugar seguro.

- ZIP: contiene los archivos que hacen funcionar el formulario en la web. Descomprímelo y sube su contenido.
- JSON: proyecto editable que debes conservar en tu equipo. No lo subas al sitio web.
- Clave de configuración: permite hacer la configuración inicial en tu servidor. No la publiques.

Si ya tienes un servicio propio que recibe las respuestas, también dispones de la opción de API externa. Consulta el [contrato de integración y API para desarrolladores](CONTRACT.es.md).

## 9. Publica el formulario

### Usa el formulario como página independiente

1. Descomprime el ZIP. Usa el panel de control del alojamiento o tu programa FTP para crear una carpeta nueva, por ejemplo contact. No sobrescribas tu sitio web actual.
2. Sube a la carpeta todos los archivos y carpetas descomprimidos.
3. Abre `setup.php` en su dirección web de instalación. Introduce la clave, selecciona dónde guardar las respuestas y configura los destinatarios y el envío de correo si hace falta. Las respuestas y las credenciales deben guardarse de forma que no puedan descargarse directamente desde Internet.
4. Abre el `index.html` publicado y envía una respuesta ficticia de prueba. Comprueba el almacenamiento y el correo antes de invitar a visitantes reales.

![Asistente de configuración inicial](images/setup-en.png)

### Integra el formulario en una página existente

Abre **Integrar en una página existente (opcional)** en Exportar. Elige un modo de visualización y una ruta a la carpeta del formulario. Copia el fragmento generado. Tras subir los archivos descomprimidos, pega el fragmento en la posición deseada del cuerpo HTML de tu página existente, no en la cabecera ni dentro de otro formulario.

Para seguir el proceso completo, consulta el [manual de instalación](INSTALL.es.md) y la [guía interactiva de instalación](https://takumi-dev.github.io/portable-form-builder/install.html?ui=es).

![Guía de instalación](images/install-en.png)

## Mostrar solo los campos en una web existente

En Exportar, abre Insertar en una página existente y elige **Solo campos (sin marco exterior)**. Se ocultan el título, la portada, el fondo, el marco y la sombra, de modo que se ve el fondo de la página. El formulario ocupa el ancho disponible y hereda la tipografía básica. Se conservan las etiquetas, campos, botón de envío, validación y confirmación; los colores de campos y botones respetan el diseño configurado.

Elige Conservar el diseño completo si también quieres el título, la portada y el marco. La página independiente no cambia.

[Probar las dos apariencias en el ejemplo](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=es)

| Solo campos (sin marco) | Diseño completo |
| --- | --- |
| ![Solo campos (sin marco)](images/embedded-fields-en.png) | ![Diseño completo](images/embedded-design-en.png) |

![Elegir el modo de visualización en Exportar](images/embed-settings-en.png)

## 10. Lista de comprobación antes de publicar

- [ ] El formulario real instalado se abre mediante HTTPS.
- [ ] Los textos y botones son legibles en ordenador y móvil.
- [ ] Los campos obligatorios, opciones, cálculos y pantallas de confirmación y finalización funcionan como se espera.
- [ ] Una respuesta de prueba llega al lugar de almacenamiento elegido y se reciben los correos necesarios.
- [ ] Los adjuntos, respuestas, configuración y contraseñas no se pueden abrir directamente mediante una URL pública.
- [ ] Se ha configurado la protección contra spam y los visitantes conocen el uso que se hace de sus datos personales.
- [ ] El JSON editable y la clave de configuración están guardados en un lugar seguro.

Si los correos no llegan, sigue la [guía de configuración de correo y cómo evitar que llegue a spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=es).

Cada alojamiento tiene sus propios ajustes de almacenamiento, autenticación de correo y servidor. Que la vista previa funcione no demuestra que el formulario ya instalado esté listo para recibir respuestas.

[Manual de instalación](INSTALL.es.md) · [Creación de plantillas](TEMPLATES.es.md) · [Privacidad y seguridad](../SECURITY.es.md)
