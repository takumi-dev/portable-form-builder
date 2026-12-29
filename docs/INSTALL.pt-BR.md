# Da criação à publicação do formulário

[English](INSTALL.md) · [日本語](INSTALL.ja.md) · [简体中文](INSTALL.zh-Hans.md) · [繁體中文](INSTALL.zh-Hant.md) · [한국어](INSTALL.ko.md) · [Español](INSTALL.es.md) · [Français](INSTALL.fr.md) · [Deutsch](INSTALL.de.md) · Português (Brasil)

Crie um formulário no navegador e coloque-o no seu site, sem instalar nenhum programa especial.

**[Criar um formulário agora na ferramenta online](https://takumi-dev.github.io/portable-form-builder/?ui=pt-BR)**

A demonstração é um editor de formulários completo e funcional. Você pode baixar o formulário que acabou de criar em um arquivo ZIP, pronto para instalação, sem precisar criar uma conta.

## 1. Criar o formulário

Escolha um modelo, altere as perguntas, as cores e a disposição dos campos. Use a prévia para conferir como ficará em celulares. Consulte também o [manual de uso do editor](USER-GUIDE.pt-BR.md).

![Lista de modelos](images/templates-en.png)

![Tela de criação do formulário](images/editor-en.png)

## 2. Baixar o formulário criado

Abra **Exportar**, escolha a opção de hospedagem web e clique no botão para baixar o ZIP de instalação.

![Escolher o método de instalação na tela de exportação](images/export-en.png)

A **chave de configuração (Setup key)** exibida no momento do download será necessária para configurar o formulário no servidor. Guarde-a em local seguro no computador, de preferência em um gerenciador de senhas. O ZIP contém apenas os dados usados para verificar a chave, não a própria chave.

Se perder a chave antes de finalizar a configuração, faça uma nova exportação para gerar outra chave.

## 3. Enviar os arquivos para a hospedagem

### O que você vai precisar

- Uma hospedagem que ofereça PHP 8.2 ou superior, com sessions, mbstring e fileinfo.
- Um endereço de site com HTTPS (SSL).
- Um local para armazenar dados no servidor que permita gravação, mas que não esteja acessível publicamente pela web.

Ative PHP e SSL pelo painel da hospedagem. Não é necessário usar SSH, npm ou Composer. Se sua hospedagem for estática e não executar PHP, use a versão com API externa.

### Quais arquivos enviar

Extraia o ZIP no seu computador e abra o gerenciador de arquivos da hospedagem ou um programa de FTP (preferencialmente FTPS ou SFTP, que usam criptografia). Você pode aproveitar a conta de hospedagem que já utiliza. Não sobrescreva seu site atual: crie uma nova pasta, como `contact`, e **envie todos os arquivos extraídos**.

Exemplo:

```text
public_html/
  contact/
    index.html      ← formulário
    setup.php       ← tela de configuração
    mail/           ← recursos de e-mail
    …               ← todos os demais arquivos do ZIP
```

Guarde o ZIP original, o JSON editável, a chave de configuração e as senhas no computador. Não há necessidade de colocá-los em um local acessível pela web.

No editor, abra o guia detalhado de instalação pela seção Exportar, ou abra `install.html?ui=pt-BR` no navegador depois de extrair o ZIP. Você poderá acompanhar as cinco etapas com uma lista de verificação. Os campos de URL servem para substituir o endereço de exemplo pelo seu, não verificam a hospedagem automaticamente.

![Etapas de instalação e orientação sobre o URL](images/install-en.png)

## 4. Configurar o formulário

Se você instalou em `https://example.org/contact/`, por exemplo, acesse `https://example.org/contact/setup.php` no navegador. Substitua example.org pelo seu domínio.

1. Confira os resultados da verificação de PHP e do local de armazenamento.
2. Insira a chave de configuração que guardou no download.
3. Escolha como armazenar as respostas. Para o primeiro teste, recomendamos CSV, que pode ser aberto numa planilha.
4. Se precisar de e-mail, informe o destinatário das notificações. Caso contrário, escolha a opção de não enviar e-mails. Se selecionar a opção de apenas e-mail, será obrigatório configurar o envio.

**O local de armazenamento de respostas, anexos e configurações não pode ser acessível diretamente pela web.** Se você opera vários sites no mesmo servidor, verifique se nenhum de seus endereços permite acessar esses dados. Em caso de dúvida, consulte a empresa de hospedagem.

## 5. Configurar e-mail, se necessário

| Opção | Quando escolher |
| --- | --- |
| E-mail da hospedagem | Quando sua hospedagem oferece a função PHP mail |
| SMTP externo | Quando seu provedor de e-mail fornece nome de servidor, usuário e outras informações de SMTP |
| Sem envio de e-mail | Quando basta armazenar as respostas |

No SMTP, use STARTTLS na porta 587 ou TLS implícito na porta 465, conforme instruções do provedor. Informe as senhas apenas na tela de configuração. As credenciais são armazenadas em texto simples, fora da pasta pública.

![Escolha do método de envio de e-mail na configuração](images/setup-en.png)

Clique em enviar teste ao administrador e confira a própria caixa de entrada. Esse botão envia somente uma mensagem de teste ao endereço administrativo, independentemente das opções de resposta automática ou Reply-To. Caso não chegue, confira também a pasta de spam.

**[Guia de configuração de e-mail e prevenção de spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=pt-BR)**

![Diagnóstico para e-mails que não chegaram](images/mail-help-en.png)

## 6. Evitar envios indesejados com Turnstile

Cloudflare Turnstile é um recurso que ajuda a reduzir envios automatizados em massa e mensagens indesejadas. É obrigatório para usar respostas automáticas. Você pode usá-lo mesmo que seu domínio não seja administrado pela Cloudflare.

### Obter as duas chaves

1. Entre no [painel da Cloudflare](https://dash.cloudflare.com/). Se ainda não tiver uma conta, crie uma.
2. Abra Turnstile e escolha **Add widget** (Adicionar widget).
3. Dê um nome ao widget, por exemplo, Formulário de contato. Para sites destinados ao Brasil, selecione a região fora da China (Rest of World).
4. Adicione o nome do domínio onde o formulário será instalado. Para `https://example.org/contact/`, informe somente `example.org`, sem https:// nem /contact/.
5. Normalmente é indicado escolher o modo **Managed** (Gerenciado). Em seguida, clique em **Create** (Criar).
6. Guarde as chaves **Site key** (chave do site) e **Secret key** (chave secreta). Não divulgue a chave secreta.

Confira os detalhes de tela e instruções atualizadas no [guia oficial da Cloudflare](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/).

### Configurar no formulário

Na etapa final da configuração, abra a seção Cloudflare Turnstile / Webhook e cole cada chave em seu campo correspondente. Se não usar webhook, deixe esse campo em branco.

![Campos para chave do site e chave secreta do Turnstile](images/turnstile-en.png)

Faça um envio de teste pelo formulário para verificar o funcionamento. As [chaves de teste oficiais](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) da Cloudflare servem apenas para verificações. Use as chaves do próprio widget no formulário público.

## 7. Publicar o formulário

Depois de confirmar o local de armazenamento, marque a caixa correspondente e salve a configuração. A tela de configuração fica indisponível após a conclusão (erro 404).

Abra o endereço do formulário, como `https://example.org/contact/index.html`, envie uma resposta fictícia e confira se ela foi armazenada e os e-mails chegaram. Se usar resposta automática, preencha o formulário com um endereço sob seu controle para conferir o recebimento.

![Exemplo de formulário no celular](images/mobile-en.png)

Depois de confirmar o funcionamento, remova `setup.php` e divulgue o endereço do formulário no seu site ou nas redes sociais. Não transfira arquivos CSV de respostas para pastas públicas.

## Mostrar apenas os campos em um site existente

Em Exportar, abra Incorporar em uma página existente e escolha **Apenas campos (sem moldura externa)**. O título, a capa, o fundo, a moldura e a sombra do formulário ficam ocultos, deixando o fundo do site visível. O formulário ocupa a largura disponível e herda a tipografia básica. Rótulos, campos, botão de envio, validação e confirmação permanecem; as cores dos campos e botões seguem o design escolhido.

Escolha Manter o design completo se desejar mostrar também o título, a capa e a moldura. A página independente não muda.

[Testar as duas aparências no exemplo](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=pt-BR)

| Apenas campos (sem moldura) | Design completo |
| --- | --- |
| ![Apenas campos (sem moldura)](images/embedded-fields-en.png) | ![Design completo](images/embedded-design-en.png) |

![Escolher o modo de exibição na exportação](images/embed-settings-en.png)

## Solução de problemas

| Problema | O que conferir primeiro |
| --- | --- |
| A página do formulário não abre | Endereço, local dos arquivos enviados, PHP e HTTPS |
| A configuração não avança | Chave de configuração, versão do PHP e local de armazenamento |
| E-mail não chegou | Destinatário, pasta de spam, [guia de configuração e prevenção de spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=pt-BR) |
| Não consigo enviar | HTTPS, período de recebimento, campos obrigatórios, Turnstile e tamanho dos anexos |

Para medidas de proteção e tratamento de respostas e informações pessoais, consulte o [guia de segurança](../SECURITY.pt-BR.md).

## Requisitos detalhados e incorporação (para desenvolvedores)

<details>
<summary>Ambiente do servidor, API externa, incorporação em sites existentes e detalhes de erros</summary>

A versão PHP precisa de PHP 8.2 ou superior (sessions, mbstring, fileinfo), HTTPS, um diretório pai privado e gravável fora da raiz pública e um URL que corresponda diretamente a uma pasta real. Confirme se o PHP é executado, não servido como código-fonte. Em uma hospedagem estática, use a versão de API externa, que tem seu próprio `install.html`. Tanto a página do formulário quanto o endpoint precisam de HTTPS; páginas HTTP inseguras não coletam nem enviam respostas. Configure armazenamento, notificações e autenticação no servidor que recebe os dados.

Use uma nova pasta, sem reutilizar o caminho de outro formulário: uma pasta reutilizada pode herdar o destino e a contagem de respostas anteriores. Faça backup das configurações e respostas privadas existentes antes de gerenciá-las ou desativar uma instalação. Se perder a chave antes da configuração, use um ZIP novo; para baixar novamente sem trocar de chave, utilize a opção de baixar o mesmo ZIP no painel de exportação concluída.

Em hospedagens compartilhadas com raízes de domínio aninhadas em `public_html`, o armazenamento é colocado acima do `public_html` mais externo. Verifique se nenhum alias permite acessar esse local. Ao atualizar de uma versão anterior que gravava no diretório pai da raiz aninhada, a configuração é bloqueada com `storageMigration` até que o administrador migre com segurança o diretório privado existente para fora de todas as raízes públicas. Faça backup dos dados, não exclua nem sobrescreva.

O local do CSV é a pasta `.portable-…` na área privada. Talvez seja necessário habilitar a exibição de arquivos ocultos. Para o CSV, confirme que o envio fictício gerou exatamente uma linha adicional. No WordPress, use um bloco HTML personalizado com as permissões de um administrador confiável. Coloque trechos script/iframe no corpo da página, no local desejado, não no head ou dentro de outro formulário. Ajuste a altura do iframe ao site. Consulte o [contrato de exportação e dados](CONTRACT.pt-BR.md).

### Detalhes dos códigos de erro

| Sintoma | Ação |
| --- | --- |
| Extensão ausente | Ative mbstring e fileinfo. Use PDO SQLite ou PDO MySQL para o banco correspondente. Turnstile e webhooks requerem cURL. |
| 503 ou erro de pasta privada | Confira a raiz de documentos, open_basedir, proprietário e permissões do diretório pai privado. Nunca use 777 nem mova dados para a raiz web. Se a hospedagem não atender a esse requisito, use o pacote estático com uma API confiável. |
| 403 / requisição rejeitada | Confira HTTPS, cookies, chave de configuração, horário de início e término, Turnstile e expiração da sessão. Depois de verificar se existe um registro, recarregue para obter um novo token. |
| 409 ou 429 | Confira o limite total, o bloqueio da configuração ou a janela de requisições de dez minutos. |
| 422 | Confira valores obrigatórios, intervalos de inteiros, listas de opções e tamanho dos arquivos. Verifique os limites de upload do servidor, post_max_size e max_input_vars. |
| E-mail não recebido | Confira o delivery.log privado, remetente autorizado, credenciais SMTP e porta. Uma falha de envio após o armazenamento não dispara reenvio automático. |

Alterar credenciais ou excluir respostas exige acesso aos arquivos privados. Não remova arquivos indiscriminadamente para reconfigurar uma instalação bloqueada. Quando o e-mail falhar, examine o delivery.log na área privada.

Use as [chaves oficiais de teste do Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) somente em instalações de teste isoladas com e-mail desabilitado. Os segredos de teste não detectam bots reais. Restrinja os nomes de host autorizados no widget de produção e mantenha a chave secreta no servidor.

</details>
