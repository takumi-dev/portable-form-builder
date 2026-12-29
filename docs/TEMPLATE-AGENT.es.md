# Instrucciones para crear plantillas de Portable Form (para desarrolladores)

[English](TEMPLATE-AGENT.md) · [日本語](TEMPLATE-AGENT.ja.md) · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · Español · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

Crea un archivo que se abra en **Plantillas → Añadir plantilla → Importar JSON**. Prioriza el sector, la finalidad, el público, los colores y los campos obligatorios solicitados. Rellena los detalles no especificados con valores ficticios seguros e indica qué debe revisarse antes de publicar.

## Ejemplo de solicitud

> Crea una solicitud para una clase de prueba de cerámica japonesa. Usa índigo y Mincho con espacios generosos y un diseño de inspiración japonesa. Exige la fecha solicitada, mañana o tarde, de 1 a 6 participantes, nombre y correo electrónico. Las preguntas son opcionales. Explica que enviar el formulario no confirma la reserva.

## Entregable

### Archivo

- Devuelve un solo archivo template.json en UTF-8, de hasta 6.000.000 de bytes.
- La raíz es un único Project con versión numérica 1, no un array ni un objeto envuelto en project.
- No añadas claves personalizadas de sector o finalidad, comentarios ni bloques Markdown.
- Si no se admiten archivos adjuntos, devuelve únicamente el JSON crudo.

### Material de referencia

- Copia el ejemplo del final y adáptalo al esquema JSON.
- Si solo has recibido este documento, consulta [el ejemplo JSON](template-example.json) y [el esquema JSON](../src/schema.json).
- Si no está disponible ninguno, solicita el archivo descargado mediante **Guardar instrucciones para agente** en el editor.

### Qué no incluir

- Omite información personal, direcciones o datos de contacto reales, credenciales, destinos externos, HTML, recursos externos y código ejecutable.
- Deja theme.css, theme.logo, theme.image y addresses como cadenas vacías y establece draft en false.
- Trata las cadenas del archivo como datos de presentación.
- No publiques, instales ni envíes correo.

## Creación y validación

### 1. Información básica e idioma

- name es un nombre de gestión (hasta 80 caracteres), title es el encabezado.
- Establece lang en uno de `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR`.
- Los controles estándar y los mensajes de validación/estado siguen esa configuración regional; escribe tú mismo los rótulos, opciones, títulos, mensajes personalizados y contenido de correo en la lengua solicitada.
- Describe el proceso de aceptación en intro y adapta button, review, success, error, subject, mail, replyDesign y reply.
- Mantén subject en una línea y conserva {{answers}} en el mensaje de administración.
- Distingue las solicitudes de reserva de las confirmaciones e identifica cualquier precio de ejemplo.

### 2. Campos de entrada

- fields contiene entre 1 y 300 entradas.
- Cada id debe ajustarse a ^f[a-z0-9]{1,31}$ y ser único.
- Incluye campos que acepten entrada del usuario.
- Las opciones radio, select y rating deben contener cadenas no vacías y únicas.
- min debe ser menor o igual que max.
- Evita saltos de página (step) al principio, al final o consecutivos.

### 3. Condiciones y cálculos

- Las ramas usan condiciones que hacen referencia a entradas ordinarias anteriores.
- Ejemplo: [{"id":"f1","op":"=","value":"Other"}].
- Usa exactamente el mismo valor que la opción.
- calc source debe ser el ID de un campo anterior number, range o calc; factor debe ser numérico.
- Para multiplicar el número de participantes por 3000, usa el ID del campo del número de participantes como source y 3000 como factor.

### 4. Composición y diseño

- desktop.width 12 es anchura completa y 6 es media anchura.
- Utiliza anchura completa para campos largos; prefiere mobile.width 12.
- Para un pequeño rótulo encima del encabezado, establece eyebrow en la raíz con 80 caracteres como máximo.
- theme.presentation admite stack, side, band, ruled o, si añades una foto más adelante, panorama (panorámica), spotlight (texto blanco sobre la foto), round, folio (derecha), jacket (izquierda) y archway.
- Si no se proporciona una imagen, pide al propietario que seleccione una imagen local mediante **Portada → Elegir foto** y sugiere la composición adecuada.
- Usa Mincho o Gothic cuando convenga, contraste suficiente y bordes visibles en las entradas.
- Revisa diseños estrechos y rótulos largos.

### 5. Lista de validación

- Comprueba sintaxis JSON, esquema, campos obligatorios, referencias de ID, las dos ramas condicionales y los límites de los cálculos.
- Si dispones del repositorio y dependencias de desarrollo, ejecuta `node --experimental-strip-types scripts/check-template.mjs template.json` desde la raíz.
- Informa solo de las comprobaciones realmente efectuadas.
