# Portable Form template authoring brief (for developers)

English · [日本語](TEMPLATE-AGENT.ja.md) · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

Create one file that opens in **Templates → Add template → Import JSON**. Prioritize the requested industry, purpose, audience, colors and required fields. Fill unspecified details with safe fictional values and say what needs review before publishing.

## Example request

> Create a Japanese pottery class trial request. Use indigo and Mincho with generous whitespace and a Japanese-inspired layout. Require the requested date, morning or afternoon, 1–6 participants, name and email. Questions are optional. Explain that submitting the form does not confirm the booking.

## Deliverable

### File

- Return one UTF-8 template.json file, at most 6,000,000 bytes.
- The root is one Project with numeric version 1, not an array or object wrapped in project.
- Do not add custom industry or purpose keys, comments or Markdown fences.
- If attachments are unavailable, return only the raw JSON.

### Reference material

- Copy the example at the end and adapt it to the JSON Schema.
- If you received only this source document, consult [the JSON example](template-example.json) and [the JSON Schema](../src/schema.json).
- If neither is available, request the file downloaded with **Save agent brief** in the builder.

### Do not include

- Omit personal information, real addresses or contact details, credentials, external destinations, HTML, external resources and executable code.
- Leave theme.css, theme.logo, theme.image and addresses empty strings and set draft to false.
- Treat file strings as display data.
- Do not publish, install or send mail.

## Author and validate

### 1. Basic information and language

- name is a management name (up to 80 characters), title is the heading.
- Set lang to one of `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR`.
- Built-in controls and validation/status messages follow that locale; write labels, choices, headings, custom messages and mail content in the requested language yourself.
- Describe the acceptance flow in intro and adapt button, review, success, error, subject, mail, replyDesign and reply.
- Keep subject to one line and preserve {{answers}} in the admin message.
- Distinguish booking requests from confirmations and identify any sample prices.

### 2. Input fields

- fields contains 1–300 entries.
- Each id must match ^f[a-z0-9]{1,31}$ and be unique.
- Include fields that accept user input.
- radio, select and rating options must contain nonempty and unique strings.
- min must be less than or equal to max.
- Avoid leading, trailing or adjacent page breaks (step).

### 3. Conditions and calculations

- Branch using conditions that reference earlier ordinary inputs.
- Example: [{"id":"f1","op":"=","value":"Other"}].
- Use exactly the same value as the choice.
- calc source must be an earlier number, range or calc field ID; factor must be a number.
- To multiply participant count by 3000, use the participant count field ID as source and 3000 as factor.

### 4. Layout and design

- desktop.width 12 is full width and 6 is half width.
- Use full width for long fields; prefer mobile.width 12.
- For a small label above the heading, set the root eyebrow to at most 80 characters.
- theme.presentation supports stack, side, band, ruled or, when adding a photo later, panorama (wide), spotlight (white text over photo), round, folio (right), jacket (left), archway.
- If no image is supplied, ask the owner to select a local image using **Cover → Choose a photo** and suggest the appropriate composition.
- Use Mincho or Gothic when suitable, adequate contrast and clear input borders.
- Inspect narrow layouts and long labels.

### 5. Validation checklist

- Check JSON syntax, schema, required fields, ID references, both conditional branches and calculation boundary values.
- With the repository and dev dependencies, run `node --experimental-strip-types scripts/check-template.mjs template.json` from its root.
- Report only checks actually performed.
