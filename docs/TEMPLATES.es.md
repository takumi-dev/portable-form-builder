# Añadir y reutilizar plantillas

[English](TEMPLATES.md) · [日本語](TEMPLATES.ja.md) · [简体中文](TEMPLATES.zh-Hans.md) · [繁體中文](TEMPLATES.zh-Hant.md) · [한국어](TEMPLATES.ko.md) · Español · [Français](TEMPLATES.fr.md) · [Deutsch](TEMPLATES.de.md) · [Português (Brasil)](TEMPLATES.pt-BR.md)

Empieza con uno de los 84 formularios listos para usar. Puedes cambiar las preguntas y el diseño y guardar tu propia versión para la próxima vez. No necesitas programar ni crear una cuenta.

**[Abrir el editor de formularios](https://takumi-dev.github.io/portable-form-builder/site/builder/index.html?ui=es)** · [Explorar la galería de fotos](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=es)

Selecciona español en el selector del editor. La interfaz y el formulario tienen idiomas independientes: los controles y mensajes estándar siguen el idioma del formulario, pero los textos de las plantillas en japonés e inglés no se traducen automáticamente. La galería permite probar el diseño; usa el editor real para guardar.

## 1. Elegir y editar una plantilla

![Selector de plantillas con filtros por sector, finalidad e idioma](images/templates-en.png)

1. Abre **Plantillas** y elige el sector y la finalidad. Belleza y bienestar más reservas muestran, por ejemplo, plantillas de peluquerías, uñas y estética. El filtro de lengua del formulario permite centrarse en la lengua deseada.
2. Selecciona una tarjeta y prueba la anchura normal y de teléfono. Elige **Mis campos → Aplicar diseño** para conservar tu contenido. Para cargar todo el proyecto, guarda antes el diseño actual en JSON y selecciona **Reemplazar formulario**.
3. Edita los títulos, preguntas, campos obligatorios y opciones. Revisa fechas, precios, pantallas de confirmación y éxito y mensajes de respuesta automática. Los ejemplos de reserva reciben solicitudes de fecha; no reservan plazas ni cobran.

![Edición de una plantilla en el editor](images/editor-en.png)

![Comprobación de la anchura de teléfono](images/mobile-en.png)

## 2. Elegir un diseño con fotos

1. Abre [la galería de fotos](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=es) y selecciona los cuatro ejemplos destacados (peluquería, ryokan, pastelería o concierto) o elige uno de los 80 diseños con fotos en la lista desplegable. Prueba a introducir respuestas de ejemplo o a cambiar a **Ancho de teléfono**. Nada se guarda ni se envía al exterior.
2. **Abrir en el editor** carga una vista previa. Pulsa **Mis campos** para conservar el contenido existente. El formulario actual solo cambia cuando aplicas el diseño.

![Ejemplo de consulta comercial](images/template-1-en.png)

![Ejemplo de inscripción a una conferencia](images/template-2-en.png)

1. Para cambiar únicamente la imagen, selecciona la foto en el editor y abre **Portada → Elegir una foto** en el panel derecho. Desmarca **Usar el diseño sugerido** para mantener el diseño actual. Sube un archivo JPEG, PNG o WebP local (hasta 1 MB) mediante el control de imagen de fondo.
2. Prueba las disposiciones circular o lado a lado en **Diseño → Composición**. Las posiciones horizontales y verticales de la portada van de 0 (izquierda/arriba) a 50 (centro) y 100 (derecha/abajo). Solo las direcciones en las que sobresale la imagen afectan al recorte. Edita los títulos en el panel correspondiente. Comprueba el contraste sobre fotos oscuras.
3. Las fotos se conservan en el JSON editable. Mantén el archivo `cover.webp` exportado junto al CSS al subir el ZIP. Reemplaza las imágenes ilustrativas por fotos precisas y con licencia adecuada de negocios, instalaciones o productos reales.

## 3. Guardar tu propia plantilla

1. Elige **Plantillas → Añadir plantilla → Formulario actual**. Pon nombre a la versión guardada, selecciona sector y finalidad y elige **Guardar en Mis plantillas**. El título del formulario activo no cambia.
2. Usa **Mis plantillas** para reutilizarla. Cambios posteriores en el formulario activo no alteran la versión guardada. Guarda revisiones con un nombre nuevo y elimina la anterior solo tras comprobar la nueva.

## 4. Pedir a una IA que cree una plantilla

1. Elige **Plantillas → Añadir plantilla → Copiar instrucciones para agente**, pégalas en un chat o adjunta `template-agent-es.md` descargado mediante **Guardar instrucciones para agente**. Contiene la especificación, ejemplo y reglas de validación. El editor nunca envía información a una IA de forma automática. Consulta también la [versión española de las instrucciones](TEMPLATE-AGENT.es.md).
2. Incluye una petición como la siguiente, adaptada a tu sector. No incluyas datos de clientes ni contraseñas de correo.

> Crea un formulario de inscripción a una clase de cerámica. Usa un título índigo, tipografía Mincho y una columna en teléfonos. Exige fecha solicitada, mañana o tarde, número de participantes (1–6), nombre y correo electrónico. Las preguntas son opcionales. Explica que enviar el formulario solo solicita la reserva. Devuelve un archivo template.json para Portable Form.

3. Guarda el archivo recibido y elige **Importar JSON** para cargarlo. Si quieres probar primero, descarga **Guardar ejemplo JSON**.
4. Comprueba el título y el número de campos y asigna el nombre de gestión, sector y finalidad deseados antes de guardar. Esto no altera el formulario actual.
5. Abre su tarjeta y prueba entradas, validación de campos obligatorios, rutas condicionales, cálculos y anchura de teléfono. Después de aplicarla, previsualiza las pantallas de confirmación y éxito. Comprueba la recepción y las notificaciones por separado en un entorno aislado antes de usarla de verdad.

## 5. Transferir, compartir y eliminar

- Las versiones guardadas pertenecen al navegador y origen actuales. Otro navegador, dispositivo o URL puede no mostrarlas. La navegación privada y el borrado de datos del navegador pueden eliminarlas.
- Guarda una copia de cada versión mediante **Mis plantillas → tarjeta → Guardar JSON**. Usa **Importar JSON** en otro dispositivo y vuelve a seleccionar sector y finalidad.
- El JSON contiene campos, imágenes, textos y configuración. Antes de compartir, comprueba los derechos sobre las imágenes, textos privados y diccionarios de direcciones. No se necesitan respuestas ni claves de configuración de despliegue.
- **Eliminar** borra la versión guardada tras pedir confirmación. No se puede deshacer en el editor.

| Problema | Acción |
| --- | --- |
| No aparece Añadir | Cierra la demostración y abre Plantillas en el editor real. |
| No se puede importar | Usa un único archivo JSON UTF-8 de hasta 6 MB, no un ZIP de despliegue. Elimina comentarios de IA y bloques de código Markdown. Facilita al autor el error de validación y las instrucciones para corregirlo. |
| Mismo nombre | Elige un nombre distinguible, como Clase de prueba 2. |
| No se puede guardar | Comprueba permisos y espacio de almacenamiento del navegador. Primero haz copias JSON de las plantillas existentes y después reduce las imágenes grandes. |
| Falta una plantilla | Borra filtros y comprueba que usas el mismo navegador y URL que cuando la guardaste. |

[Guía de creación de formularios](USER-GUIDE.es.md) · [Guía de instalación](INSTALL.es.md)

## Referencia para desarrolladores

<details>
<summary>Ver instrucciones técnicas y de código fuente</summary>

[Ejemplo JSON](template-example.json) · [Instrucciones de creación](TEMPLATE-AGENT.es.md) · [Esquema JSON](../src/schema.json)

Los usuarios no necesitan editar archivos fuente para añadir una plantilla. Para validar en el repositorio, con las dependencias de desarrollo instaladas, ejecuta desde la raíz:

~~~sh
node --experimental-strip-types scripts/check-template.mjs docs/template-example.json
~~~

El comprobador usa el mismo esquema y la validación entre campos que el editor. Los códigos de salida son 0 para válido, 1 para inválido o ilegible y 2 para uso incorrecto. La calidad visual, la exactitud de los mensajes y la entrega requieren comprobaciones separadas.

Para añadir una plantilla japonesa incorporada, agrega una receta antes de `japaneseProject` en `src/japan.ts`. Mantén estables los índices existentes. Elige una finalidad de 1 (contacto), 2 (reserva), 3 (evento), 4 (solicitud), 5 (encuesta). Crea los campos dentro de la fábrica para que los ID y las referencias sean nuevos. Emplea una composición distintiva y campos específicos del sector. Por ejemplo, puedes añadir esta receta al módulo:

~~~ts
add("learning", 3, "陶芸体験の申込", "Pottery class",
  "日程を確認して折り返します。", "体験を申し込む",
  "tea", "23496d", "seigaiha",
  () => [date(), pick("時間帯", "午前・午後", 6), n("人数", 12, 1, 6),
    ...contact(), memo("ご質問")]);
~~~

Ejecuta `npm test`, `npm run test:dom` y `npm run browser:templates`. Comprueba las anchuras de escritorio y teléfono y el ZIP descomprimido. La compilación regenera `dist/template-agent.md` y las variantes de lengua (incluida `dist/template-agent-es.md`) a partir de las instrucciones escritas, el ejemplo JSON público y el esquema actual. Regenera con `npm run build`; no edites los archivos generados.

### Añadir una portada incorporada

Coloca un WebP sin metadatos en `src/photography/`. Asocia el nombre exacto del proyecto incorporado en `src/photography.json` a un nombre de archivo base único y una composición. Mantén estable el nombre base para los enlaces de vista previa. Usa una foto cuadrada para round, jacket, folio o archway, un recorte ancho para panorama o spotlight y retrato para side. Las sobrescrituras opcionales de color y tipo están en `src/collection.ts`. Actualiza los recuentos del catálogo y las pruebas al añadir imágenes. La compilación incorpora archivos locales para editar sin conexión. El ZIP de ejecución utiliza únicamente la portada seleccionada.

</details>
