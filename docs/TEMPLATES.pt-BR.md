# Adicionar e reutilizar modelos

[English](TEMPLATES.md) · [日本語](TEMPLATES.ja.md) · [简体中文](TEMPLATES.zh-Hans.md) · [繁體中文](TEMPLATES.zh-Hant.md) · [한국어](TEMPLATES.ko.md) · [Español](TEMPLATES.es.md) · [Français](TEMPLATES.fr.md) · [Deutsch](TEMPLATES.de.md) · Português (Brasil)

Comece com um dos 84 formulários prontos. Você pode mudar as perguntas e o design e salvar sua versão para usar novamente. Não é necessário programar nem criar uma conta.

**[Abrir o editor de formulários](https://takumi-dev.github.io/portable-form-builder/site/builder/index.html?ui=pt-BR)** · [Explorar a galeria de fotos](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=pt-BR)

Selecione Português (Brasil) na parte superior do editor. O idioma do editor e o do formulário são independentes: os controles e mensagens padrão seguem o idioma do formulário, mas o texto dos modelos japoneses e ingleses não é traduzido automaticamente. A galeria permite experimentar o design; use o editor real para salvar.

## 1. Escolher e editar um modelo

![Seletor de modelos com filtros por setor, finalidade e idioma](images/templates-en.png)

1. Abra **Templates** (Modelos) e escolha setor e finalidade. Beleza e bem-estar e reservas, por exemplo, exibem modelos de salão de beleza, manicure e estética. O filtro de idioma do formulário permite focar no idioma desejado.
2. Selecione um cartão e experimente larguras normal e de celular. Escolha **My fields → Apply design** (Meus campos → Aplicar design) para manter o conteúdo atual. Para carregar o projeto inteiro, salve o design atual como JSON primeiro e escolha **Replace form** (Substituir formulário).
3. Edite títulos, perguntas, campos obrigatórios e opções. Revise datas, preços, telas de confirmação e sucesso e mensagens de resposta automática. Os exemplos de reserva coletam solicitações de datas; não reservam horários nem recebem pagamentos.

![Edição de um modelo no editor](images/editor-en.png)

![Conferência da largura de celular](images/mobile-en.png)

## 2. Escolher um design com fotos

1. Abra [a galeria de fotos](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=pt-BR) e escolha um dos quatro exemplos em destaque (salão de beleza, ryokan, confeitaria ou concerto), ou selecione um dos 80 designs com fotos na lista suspensa. Experimente inserir respostas de exemplo ou alternar para **Phone width** (Largura de celular). Nada é salvo ou enviado externamente.
2. **Open in builder** (Abrir no editor) carrega uma prévia. Escolha **My fields** (Meus campos) para manter o conteúdo existente. O formulário atual só muda quando você aplica o design.

![Exemplo de contato comercial](images/template-1-en.png)

![Exemplo de inscrição em conferência](images/template-2-en.png)

1. Para alterar apenas a imagem, selecione a foto no editor e abra **Cover → Choose a photo** (Capa → Escolher foto) no painel direito. Deixe **Use the suggested layout** (Usar layout sugerido) desmarcado para manter o layout atual. Carregue um JPEG, PNG ou WebP local (até 1 MB) pelo controle de imagem de fundo.
2. Experimente arranjos arredondados ou lado a lado em **Layout → Composition** (Layout → Composição). As posições horizontal e vertical da capa variam de 0 (esquerda/topo), passando por 50 (centro), até 100 (direita/base). Somente as direções em que a imagem ultrapassa a área disponível afetam o recorte. Edite os títulos no painel de títulos. Confira o contraste sobre fotos escuras.
3. As fotos são salvas no JSON editável. Mantenha o `cover.webp` exportado junto ao CSS ao enviar o ZIP. Substitua imagens ilustrativas por imagens exatas e devidamente licenciadas de empresas, instalações ou produtos reais.

## 3. Salvar seu próprio modelo

1. Escolha **Templates → Add template → Current form** (Modelos → Adicionar modelo → Formulário atual). Dê um nome ao instantâneo, selecione setor e finalidade e escolha **Save to My templates** (Salvar em meus modelos). O título do formulário permanece inalterado.
2. Use **My templates** (Meus modelos) para reutilizá-lo. Edições posteriores do formulário em trabalho não alteram o instantâneo salvo. Salve revisões com novo nome e remova o instantâneo anterior somente após conferir a revisão.

## 4. Pedir que uma IA crie um modelo

1. Escolha **Templates → Add template → Copy agent brief** (Modelos → Adicionar modelo → Copiar instruções para agente), cole em um chat ou anexe `template-agent-pt-BR.md`, baixado por **Save agent brief** (Salvar instruções para agente). Contém a especificação, o exemplo e as orientações de validação no idioma da interface. O editor nunca envia informações a uma IA automaticamente.
2. Inclua um pedido como o seguinte, adaptado ao seu setor. Não inclua dados de clientes nem senhas de e-mail.

> Crie um formulário de inscrição para aula de cerâmica. Use um título índigo, fonte Mincho e uma coluna em celulares. Exija a data desejada, manhã ou tarde, número de participantes (1 a 6), nome e e-mail. Perguntas são opcionais. Explique que o envio apenas solicita uma reserva. Retorne um arquivo template.json para Portable Form.

3. Salve o arquivo retornado e escolha **Import JSON** (Importar JSON) para carregá-lo. Para experimentar primeiro, baixe **Save example JSON** (Salvar JSON de exemplo).
4. Confira o título e a contagem de campos e atribua o nome de gerenciamento, o setor e a finalidade preferidos antes de salvar. Isso não altera o formulário que está editando atualmente.
5. Abra seu cartão e experimente entradas, validação de campos obrigatórios, ramificações condicionais, cálculos e largura de celular. Depois de aplicar o modelo, visualize as telas de confirmação e sucesso. Verifique aceitação e notificações separadamente em um ambiente de testes isolado antes do uso real.

## 5. Transferir, compartilhar e excluir

- Os instantâneos salvos são armazenados para o navegador e origem atuais. Um navegador, dispositivo ou URL diferente pode não exibi-los. A navegação privada e a limpeza dos dados do navegador podem removê-los.
- Faça backup de cada instantâneo com **My templates → card → Save JSON** (Meus modelos → cartão → Salvar JSON). Use **Import JSON** em outro dispositivo e selecione novamente o setor e a finalidade.
- O JSON contém campos, imagens, textos e configurações. Antes de compartilhar, confira os direitos de imagem, textos privados e eventuais dicionários de endereço. Dados de respostas e chaves de configuração de implantação não são necessários.
- **Delete** (Excluir) remove o instantâneo salvo após confirmação. Não pode ser desfeito no editor.

| Problema | Ação |
| --- | --- |
| Sem botão Adicionar | Feche a visita guiada e abra Modelos no editor real. |
| Não é possível importar | Use um único arquivo JSON UTF-8 de até 6 MB, não um ZIP de implantação. Remova comentários da IA e delimitadores de código. Forneça ao autor o erro de validação e as instruções para corrigi-lo. |
| Mesmo nome | Escolha um nome distinguível, como Aula experimental 2. |
| Não é possível salvar | Confira a permissão de armazenamento e o espaço do navegador. Primeiro faça backup dos modelos existentes como JSON, depois reduza imagens grandes. |
| Modelo ausente | Limpe os filtros e confirme se está usando o mesmo navegador e URL de quando o salvou. |

[Guia de criação de formulários](USER-GUIDE.pt-BR.md) · [Guia de instalação](INSTALL.pt-BR.md)

## Referência para desenvolvedores

<details>
<summary>Ver as especificações técnicas e as instruções de código-fonte</summary>

[Exemplo JSON](template-example.json) · [Instruções de criação](TEMPLATE-AGENT.pt-BR.md) · [JSON Schema](../src/schema.json)

Usuários não precisam editar arquivos-fonte para adicionar um modelo. Para validar o repositório com as dependências de desenvolvimento instaladas, execute o seguinte a partir da raiz do projeto:

~~~sh
node --experimental-strip-types scripts/check-template.mjs docs/template-example.json
~~~

O verificador usa o mesmo schema e validação entre campos do editor. Os códigos de saída são 0 para válido, 1 para inválido ou ilegível e 2 para uso incorreto. Qualidade visual, exatidão de mensagens e entrega exigem verificações separadas.

Para contribuir com um modelo integrado em japonês, acrescente uma receita antes de `japaneseProject` em `src/japan.ts`. Mantenha os índices existentes estáveis. Escolha a finalidade entre 1 (contato), 2 (reservas), 3 (eventos), 4 (inscrições), 5 (pesquisas). Crie campos dentro da função de fábrica para que IDs e referências sejam novos. Use uma composição distinta e campos específicos do domínio. Por exemplo, nesse módulo você pode adicionar esta receita.

~~~ts
add("learning", 3, "陶芸体験の申込", "Pottery class",
  "日程を確認して折り返します。", "体験を申し込む",
  "tea", "23496d", "seigaiha",
  () => [date(), pick("時間帯", "午前・午後", 6), n("人数", 12, 1, 6),
    ...contact(), memo("ご質問")]);
~~~

Execute `npm test`, `npm run test:dom` e `npm run browser:templates`. Confira larguras de desktop e celular e o ZIP extraído. O build regenera `dist/template-agent.md` e as variantes localizadas, incluindo `dist/template-agent-pt-BR.md`, a partir das instruções escritas, do exemplo JSON público e do schema atual. Gere novamente com `npm run build`. Não edite os arquivos gerados.

### Adicionar uma capa integrada

Coloque um WebP sem metadados em `src/photography/`. Mapeie o nome exato do projeto integrado em `src/photography.json` para um nome-base de arquivo exclusivo e uma composição. Mantenha esse nome estável para os links de prévia. Use uma foto quadrada para round, jacket, folio ou archway, um recorte amplo para panorama ou spotlight e uma imagem vertical para side. Substituições opcionais de cores e tipos ficam em `src/collection.ts`. Atualize as contagens do catálogo e testes ao adicionar novas imagens. O build incorpora arquivos locais para edição offline. O ZIP do ambiente de execução usa apenas a capa selecionada.

</details>
