# Portable Form Builder

[English](README.md) · [日本語](README.ja.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · Português (Brasil)

**[Abrir o editor de formulários online](https://takumi-dev.github.io/portable-form-builder/?ui=pt-BR)**

[Site oficial](https://takumi-dev.github.io/portable-form-builder/site/?lang=pt-BR) · [Experimentar um formulário incorporado](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=pt-BR) · [Manual ilustrado](https://takumi-dev.github.io/portable-form-builder/site/guide/pt-BR.html)

**Crie seu formulário agora, baixe o ZIP pronto para instalação e hospede no seu próprio site.** A ferramenta online não é apenas uma prévia: você pode criar e exportar o formulário diretamente, sem instalar programas ou criar uma conta.

Crie formulários de contato, reservas, inscrições e pesquisas com várias etapas no navegador. Baixe os arquivos para instalação na sua hospedagem, com a opção de editar o projeto novamente mais tarde. Não há cadastro obrigatório, limite de exportação nem logotipo obrigatório. As respostas são recebidas pelo seu próprio servidor.

[Manual de uso do editor](https://takumi-dev.github.io/portable-form-builder/site/guide/pt-BR.html) · [Da criação à publicação](https://takumi-dev.github.io/portable-form-builder/site/install/pt-BR.html) · [Configuração de e-mail e prevenção de spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=pt-BR)

## Usar o editor no seu computador (versão para download)

Você também pode usar o editor localmente, em vez da versão online.

1. [Baixe o ZIP pronto para usar](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip).
2. Extraia (descompacte) o arquivo ZIP baixado.
3. Clique duas vezes em `index.html` na pasta extraída para abri-lo no navegador.

Não é preciso instalar Node.js ou npm nem digitar comandos. Esse ZIP contém o próprio editor. O ZIP de instalação do formulário criado é baixado separadamente em **Exportar**.

## O que você pode fazer

- **Personalize o design.** Ajuste campos, espaços, cores, tipografia e layout responsivo. Escolha entre 84 modelos ou [adicione, importe e salve seus próprios modelos reutilizáveis](https://takumi-dev.github.io/portable-form-builder/site/templates/pt-BR.html).
- **Integre ao seu site.** Inclua o formulário em uma página que você já possui, conservando o visual do seu site ou aplicando o design personalizado. [Instalação e integração](https://takumi-dev.github.io/portable-form-builder/site/install/pt-BR.html).
- **Mantenha o controle dos dados.** As respostas do formulário instalado podem chegar por e-mail ou ser salvas em um banco MySQL, em arquivo CSV ou no SQLite. Ao hospedar o formulário no seu próprio servidor, você pode gerenciar os dados com uma configuração segura.
- Campos condicionais, cálculos, confirmação, anexos, armazenamento e notificações por e-mail sem limites de exportação ou marca obrigatória.
- O idioma da interface do editor e o idioma de execução do formulário são configurações independentes. Ambos oferecem nove idiomas: inglês, japonês, chinês simplificado e tradicional, coreano, espanhol, francês, alemão e português do Brasil. Alterar a interface não traduz automaticamente textos personalizados ou modelos existentes. O assistente de instalação e e-mail também oferece os nove idiomas.

## Capturas de tela (interface em inglês)

![Editor para computador](docs/images/editor-en.png)

| Prévia no celular | Exportação do ZIP de instalação | Configuração inicial |
| --- | --- | --- |
| ![Prévia no celular](docs/images/mobile-en.png) | ![Exportação do ZIP](docs/images/export-en.png) | ![Assistente de configuração inicial](docs/images/setup-en.png) |

Antes de aceitar respostas reais, verifique HTTPS, armazenamento privado, proteção contra abuso e entrega de e-mails no seu ambiente. Não armazene senhas, chaves ou outros dados confidenciais no editor ou no JSON do projeto.

[Manual de uso](https://takumi-dev.github.io/portable-form-builder/site/guide/pt-BR.html) · [Guia de instalação](https://takumi-dev.github.io/portable-form-builder/site/install/pt-BR.html) · [Segurança](https://takumi-dev.github.io/portable-form-builder/site/security/pt-BR.html) · [Configuração de e-mail e prevenção de spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=pt-BR)

## Mostrar apenas os campos em um site existente

Em Exportar, abra Incorporar em uma página existente e escolha **Apenas campos (sem moldura externa)**. O título, a capa, o fundo, a moldura e a sombra do formulário ficam ocultos, deixando o fundo do site visível. O formulário ocupa a largura disponível e herda a tipografia básica. Rótulos, campos, botão de envio, validação e confirmação permanecem; as cores dos campos e botões seguem o design escolhido.

Escolha Manter o design completo se desejar mostrar também o título, a capa e a moldura. A página independente não muda.

[Testar as duas aparências no exemplo](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=pt-BR)

| Apenas campos (sem moldura) | Design completo |
| --- | --- |
| ![Apenas campos (sem moldura)](docs/images/embedded-fields-en.png) | ![Design completo](docs/images/embedded-design-en.png) |

## Modelos

Há 84 modelos editáveis, dos quais 80 incluem fotografias. Filtre por setor, finalidade e idioma do formulário, experimente o modelo e aplique somente o design ou substitua o formulário completo. Os modelos conservam seus idiomas originais; você pode personalizar os textos.

**[Galeria interativa de modelos](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=pt-BR)** · [Guia de fotos e modelos](https://takumi-dev.github.io/portable-form-builder/site/templates/pt-BR.html)

![Explorador de modelos](docs/images/templates-en.png)

| Consulta empresarial | Inscrição em uma conferência |
| --- | --- |
| ![Modelo de formulário de consulta empresarial](docs/images/template-1-en.png) | ![Modelo de formulário de inscrição em uma conferência](docs/images/template-2-en.png) |

## Primeiros passos

**[Abrir o editor online](https://takumi-dev.github.io/portable-form-builder/?ui=pt-BR)**. Não é necessário instalar, criar conta ou compilar localmente. Escolha um modelo, edite e visualize o formulário no navegador. É o editor completo, não uma demonstração somente para leitura: salve o JSON editável e baixe diretamente um ZIP PHP ou estático/API pronto para implantação em Exportar. A prévia não envia respostas e exportar não publica o formulário. Extraia e envie os arquivos para seu próprio servidor; guarde a chave de configuração da versão PHP.

1. Adicione ou selecione campos, definindo rótulos, largura, obrigatoriedade e estilo.
2. Confira a prévia em computadores e celulares. Nenhuma resposta real é enviada pela prévia.
3. Salve uma cópia editável do formulário e use Exportar para baixar o ZIP de instalação.
4. Crie uma nova pasta na sua hospedagem e envie todos os arquivos extraídos. Guarde a chave de configuração e as senhas no computador; não é necessário enviá-las ao servidor. Siga o [guia de instalação](https://takumi-dev.github.io/portable-form-builder/site/install/pt-BR.html).

## Ambientes testados

Durante o desenvolvimento, verificamos os seguintes ambientes:

- **Telas e navegadores:** Visualização nas larguras de computador e celular com Chrome, Firefox e Safari no Mac; testes automatizados também com Chromium, Firefox e WebKit.
- **Hospedagem:** Instalação em hospedagem compartilhada com HTTPS e testes com PHP 8.2–8.5, Apache e nginx/PHP-FPM.
- **Salvar respostas:** Arquivos CSV, SQLite, MySQL e MariaDB.
- **Incorporação:** Páginas HTML comuns, WordPress, Bootstrap e Tailwind.
- **Compilação do código-fonte (para desenvolvedores):** Compilação e verificações automáticas aprovadas com Node.js 22.23.4 e 26.15.1; a versão 24 também foi testada no GitHub Actions. Consulte o [guia para desenvolvedores](docs/LOCAL.pt-BR.md) para detalhes.

Antes de receber respostas reais, teste a instalação e o envio na sua própria hospedagem.

Se ocorrer um problema, [abra uma Issue](https://github.com/takumi-dev/portable-form-builder/issues) informando o navegador, a versão do PHP e os passos para reproduzi-lo. Não inclua respostas reais nem credenciais. Reporte vulnerabilidades em privado conforme [Segurança](https://takumi-dev.github.io/portable-form-builder/site/security/pt-BR.html).


## Referências para desenvolvedores

<details>
<summary>Compilação local, integração em sites, especificações e licenças</summary>

### Compilar a partir do código-fonte (para desenvolvedores)

Siga estes passos se quiser modificar o código-fonte e compilar o editor. Eles não são necessários para usar a versão pronta para download.

1. No [repositório do GitHub](https://github.com/takumi-dev/portable-form-builder), escolha Code → Download ZIP e extraia o código-fonte ou execute `git clone https://github.com/takumi-dev/portable-form-builder.git`.
2. Instale a versão LTS (suporte de longo prazo) pelo [site oficial do Node.js](https://nodejs.org/). Normalmente o npm vem junto.
3. Abra um terminal (no Windows, por exemplo, PowerShell) e confira a instalação:

   ```sh
   node -v
   npm -v
   ```

4. No terminal, navegue até a pasta do projeto que contém `package.json` e execute:

   ```sh
   npm ci
   npm run build
   ```

5. Após a compilação, abra o arquivo gerado `dist/index.html` no navegador ou hospede `dist/` por HTTPS. Consulte também [verificação local e Docker](docs/LOCAL.pt-BR.md).

Envie os arquivos extraídos para um caminho HTTPS de mesma origem, por exemplo `contact/`. Adicione o código ao corpo HTML da página, não dentro de outro formulário:

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

Use `data-mode="shadow"` para isolar o CSS do site hospedeiro ou um iframe. Também há opções de estilos herdados e inclusão PHP. O modo API estático envia multipart/form-data; o endpoint deve cuidar de validação, proteção contra abuso, limites de requisições, armazenamento e notificações. Não inclua segredos de API na URL.

[Contrato de execução](docs/CONTRACT.pt-BR.md) · [Esquema JSON versão 1](src/schema.json) · [Regras para criação de modelos (para desenvolvedores)](docs/TEMPLATE-AGENT.pt-BR.md) · [Licenças de terceiros](docs/THIRD-PARTY.pt-BR.md) · [Histórico de alterações](CHANGELOG.pt-BR.md)

</details>

O código próprio do projeto é licenciado sob MIT. Os componentes de terceiros mantêm suas próprias licenças, incluindo PHPMailer (LGPL-2.1). Preserve os avisos de direitos autorais e licenças aplicáveis ao redistribuir. [MIT](LICENSE) · [PHPMailer](vendor/mail/LICENSE)

Em um projeto npm, execute `npm install portable-form-builder` e abra `node_modules/portable-form-builder/dist/index.html` no navegador. Não é preciso compilar: o pacote fornece arquivos web já compilados, não uma API JavaScript de importação.
