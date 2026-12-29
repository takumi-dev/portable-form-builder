# Instruções para criação de modelos do Portable Form (para desenvolvedores)

[English](TEMPLATE-AGENT.md) · [日本語](TEMPLATE-AGENT.ja.md) · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · Português (Brasil)

Crie um arquivo que abra em **Templates → Add template → Import JSON** (Modelos → Adicionar modelo → Importar JSON). Priorize o setor, finalidade, público, cores e campos obrigatórios solicitados. Preencha detalhes não especificados com valores fictícios seguros e diga o que exige revisão antes da publicação.

## Exemplo de pedido

> Crie uma solicitação de aula experimental de cerâmica japonesa. Use índigo e Mincho, com espaços generosos e um layout inspirado no Japão. Exija a data desejada, manhã ou tarde, de 1 a 6 participantes, nome e e-mail. Perguntas são opcionais. Explique que enviar o formulário não confirma a reserva.

## Entrega

### Arquivo

- Retorne um único arquivo template.json UTF-8 com no máximo 6.000.000 bytes.
- A raiz é um Project com versão numérica 1, não um array nem um objeto encapsulado em project.
- Não adicione chaves personalizadas de setor ou finalidade, comentários ou delimitadores Markdown.
- Se anexos não estiverem disponíveis, retorne apenas o JSON bruto.

### Referências

- Copie o exemplo ao final e adapte-o ao JSON Schema.
- Se recebeu apenas este documento-fonte, consulte [o exemplo JSON](template-example.json) e [o JSON Schema](../src/schema.json).
- Se nenhum estiver disponível, solicite o arquivo baixado pelo botão **Save agent brief** (Salvar instruções para agente) no editor.

### O que não incluir

- Omita informações pessoais, endereços reais ou dados de contato, credenciais, destinos externos, HTML, recursos externos e código executável.
- Deixe theme.css, theme.logo, theme.image e addresses como strings vazias e defina draft como false.
- Trate strings de arquivo como dados de exibição.
- Não publique, instale nem envie e-mails.

## Criação e validação

### 1. Informações básicas e idioma

- name é um nome de gerenciamento (até 80 caracteres), title é o título.
- Defina lang como um entre `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR`.
- Os controles integrados e as mensagens de validação e status seguem esse locale; escreva os rótulos, opções, títulos, mensagens personalizadas e conteúdo de e-mail no idioma solicitado.
- Descreva o fluxo de aceitação em intro e adapte button, review, success, error, subject, mail, replyDesign e reply.
- Limite subject a uma linha e preserve {{answers}} na mensagem do administrador.
- Diferencie solicitações de reserva de confirmações e identifique preços de exemplo.

### 2. Campos de entrada

- fields contém de 1 a 300 entradas.
- Cada id deve corresponder a ^f[a-z0-9]{1,31}$ e ser exclusivo.
- Inclua campos que aceitam entrada do usuário.
- As opções de radio, select e rating devem conter strings não vazias e exclusivas.
- min deve ser menor ou igual a max.
- Evite quebras de página (step) iniciais, finais ou adjacentes.

### 3. Condições e cálculos

- Faça ramificações usando condições que referenciem entradas comuns anteriores.
- Exemplo: [{"id":"f1","op":"=","value":"Other"}].
- Use exatamente o mesmo valor da opção.
- A origem de calc deve ser o ID de um campo number, range ou calc anterior; factor deve ser um número.
- Para multiplicar o número de participantes por 3000, use o ID do campo de quantidade de participantes como source e 3000 como factor.

### 4. Layout e design

- desktop.width 12 é largura total e 6 é meia largura.
- Use largura total para campos longos; prefira mobile.width 12.
- Para um pequeno rótulo acima do título, defina eyebrow na raiz com até 80 caracteres.
- theme.presentation aceita stack, side, band, ruled ou, ao adicionar uma foto posteriormente, panorama (largura ampla), spotlight (texto branco sobre a foto), round, folio (direita), jacket (esquerda), archway.
- Se nenhuma imagem for fornecida, peça ao responsável para selecionar uma imagem local em **Cover → Choose a photo** (Capa → Escolher foto) e sugira a composição apropriada.
- Use Mincho ou Gothic quando adequados, contraste suficiente e bordas claras das entradas.
- Confira layouts estreitos e rótulos longos.

### 5. Lista de validação

- Verifique sintaxe JSON, schema, campos obrigatórios, referências de IDs, ambas as ramificações condicionais e os valores-limite dos cálculos.
- Com o repositório e as dependências de desenvolvimento, execute `node --experimental-strip-types scripts/check-template.mjs template.json` a partir da raiz.
- Relate somente verificações efetivamente realizadas.
