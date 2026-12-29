# Primeiros passos com Portable Form Builder

[English](USER-GUIDE.md) · [日本語](USER-GUIDE.ja.md) · [简体中文](USER-GUIDE.zh-Hans.md) · [繁體中文](USER-GUIDE.zh-Hant.md) · [한국어](USER-GUIDE.ko.md) · [Español](USER-GUIDE.es.md) · [Français](USER-GUIDE.fr.md) · [Deutsch](USER-GUIDE.de.md) · Português (Brasil)

Crie um formulário de contato, reserva ou inscrição para o seu próprio site. Neste guia, vamos criar um formulário de inscrição para uma aula experimental, salvá-lo e colocá-lo online.

**[Abrir o editor de formulários](https://takumi-dev.github.io/portable-form-builder/?ui=pt-BR)**

Não é necessário instalar nada nem criar uma conta. Você pode editar e baixar um formulário real diretamente da demonstração online. Criar um formulário não significa publicá-lo nem começar a receber respostas.

## 1. Começar com um modelo

1. Selecione Português (Brasil) no seletor de idioma, na parte superior da tela.
2. Abra **Modelos** e navegue por setor ou finalidade. Um modelo de reserva ou inscrição é um bom ponto de partida.
3. Selecione um modelo e experimente preencher os campos. Você pode alternar para uma visualização do tamanho de um celular. Nada do que digitar aqui será enviado.
4. Escolha **Substituir formulário** para começar com as perguntas e configurações do modelo. Para manter suas perguntas atuais, escolha experimentar com seus campos e aplicar apenas o design.

![Seletor de modelos](images/templates-en.png)

Para conhecer os estilos disponíveis, explore a [galeria de modelos com fotos](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=pt-BR).

![Exemplo de modelo para reserva em salão de beleza](images/template-1-en.png)

## 2. Adicionar e organizar perguntas

O painel esquerdo lista os tipos de campo, o centro mostra seu formulário e o painel direito contém as configurações do elemento selecionado. Em telas estreitas, use os botões de adição e ajustes na parte superior para abrir os painéis laterais.

![Editor com os painéis de campos, formulário e configurações](images/editor-en.png)

1. Abra **Campos** e arraste um campo de texto para o formulário.
2. Selecione o novo campo no centro e escreva "Nome" na configuração **Rótulo**. O rótulo é a pergunta que os visitantes verão.
3. Ative **Obrigatório** se os visitantes precisarem responder. Adicione um campo E-mail para contato e, se for útil, um texto de exemplo.
4. Adicione um campo Seleção ou Rádio. Dê a ele o rótulo "Horário de preferência" e escreva "Manhã" e "Tarde" em linhas separadas, nas opções.
5. Adicione campos de Data, Número e Parágrafo para a data desejada, a quantidade de participantes e perguntas adicionais.

| Campo | Uso comum |
| --- | --- |
| Texto, Parágrafo | Nome ou respostas livres; parágrafo é indicado para textos mais longos |
| E-mail, Telefone | Dados de contato |
| Seleção, Rádio | Escolher uma opção |
| Caixa de seleção | Concordância ou confirmação |
| Data, Hora, Número | Datas e quantidades |
| Envio de arquivo, Assinatura | Anexos ou assinaturas manuscritas (configure também o armazenamento) |
| Seção, Nota, Divisor, Quebra de página | Organizar e explicar grupos de perguntas |

Arraste os campos para alterar a ordem ou use as setas para cima e para baixo do painel direito. Duplique um campo para criar uma pergunta semelhante. Selecione e exclua os campos que não deseja. Desfaça erros pela barra de ferramentas ou com Ctrl / ⌘ + Z. Recarregar a página limpa o histórico de edição, então salve regularmente.

## 3. Personalizar o design e o layout para celulares

Abra **Design** para ajustar as cores gerais, fontes, espaçamento, curvas dos cantos e largura do formulário. Selecione o título ou o botão de envio diretamente no centro para personalizar esse elemento individualmente.

- A largura dos campos utiliza doze colunas: 12 corresponde à largura total, 6 à metade e 4 a um terço. No computador, por exemplo, coloque dois campos curtos lado a lado.
- Selecione a capa e use a opção de escolher uma foto ou carregar uma capa para substituir a imagem. Ajuste sua posição e disposição, verificando se o texto sobre a imagem continua legível. Suas imagens podem ser JPEG, PNG ou WebP, de até 1 MB cada.
- Para reutilizar a aparência de um campo, copie o estilo e cole no outro campo. A largura do campo de destino é mantida.

Use os botões de computador, tablet e celular para conferir como o formulário fica em diferentes tamanhos de tela. Em celulares, uma única coluna costuma ser mais fácil de usar. Ajuste larguras e estilos de cada dispositivo de forma independente.

![Prévia na largura de um celular](images/mobile-en.png)

## 4. Mostrar perguntas apenas quando necessário

Por exemplo, adicione a opção "Outro" aos horários de preferência e mostre uma pergunta extra apenas quando alguém escolher essa opção.

1. Adicione um campo Parágrafo após Horário de preferência e dê a ele o rótulo "Informe o horário de sua preferência".
2. Selecione o novo campo, abra **Condições** e clique para adicionar uma condição.
3. Escolha o campo Horário de preferência, o operador de igualdade e informe "Outro" como valor. Use exatamente a mesma grafia da opção.
4. Abra **Prévia**, alterne entre Manhã e Outro e confira se a pergunta adicional só aparece quando necessário.

O campo referenciado por uma condição precisa aparecer antes no formulário. Se o campo tiver várias condições, escolha todas (cada condição precisa corresponder) ou qualquer (pelo menos uma precisa corresponder).

## 5. Calcular um total a partir da resposta

Por exemplo, mostre o valor estimado de uma aula que custa R$ 15 por participante.

1. Adicione um campo Número chamado "Participantes", com mínimo de 1 e máximo de 6.
2. Adicione depois dele um campo **Cálculo** e dê o rótulo "Total estimado (R$)".
3. No painel direito, escolha o campo Participantes como origem. Defina × como 15 e + como 0.
4. Na prévia, informe 2 participantes e confira se o resultado é 30.

Um cálculo recebe um valor numérico de um campo anterior, multiplica-o por um fator e soma uma constante. Os cálculos não processam pagamentos, e formulários de reserva não reservam horários disponíveis automaticamente.

## 6. Revisar o fluxo de envio

Abra **Configurações** e revise:

- **Idioma**: controla os botões e mensagens integrados que os visitantes veem. O idioma da interface do editor é independente. Rótulos, títulos e conteúdo dos modelos não são traduzidos automaticamente.
- **Mostrar confirmação**: adiciona uma tela de conferência antes do envio. Edite os títulos e descrições das telas de confirmação, sucesso e erro conforme necessário.
- **Notificações**: edite o assunto e a mensagem da notificação administrativa e a resposta automática. Os destinatários reais e o método de envio são configurados durante a instalação.
- **Disponibilidade**: configure horários de início e fim e limite de respostas. As datas e horários usam o fuso horário Asia/Tokyo exibido pelo editor. Um limite de 0 significa ilimitado.

Abra **Prévia** para experimentar campos obrigatórios em branco, respostas diferentes, telas de confirmação e conclusão e o layout para celulares. A prévia não envia e-mails reais nem registra respostas. Teste novamente na sua própria hospedagem antes de receber respostas de verdade.

## 7. Salvar seu trabalho

Abra o menu no canto superior esquerdo e escolha **Salvar JSON**. Guarde esse arquivo no computador. Para retomá-lo e editá-lo depois, escolha importar JSON no mesmo menu.

O arquivo JSON contém perguntas, design e configurações do formulário. É um projeto editável, não um arquivo de respostas dos visitantes nem o ZIP de instalação. O navegador também salva automaticamente o projeto atual, mas a cópia pode desaparecer se você limpar os dados do navegador ou trocar de dispositivo. Mantenha um backup JSON dos trabalhos importantes.

Se aparecer um aviso de salvamento automático, mantenha a página aberta e use a opção de salvar JSON no próprio aviso para preservar o trabalho atual.

### Criar seu próprio modelo

Para formulários que pretende reutilizar, abra **Modelos → Adicionar modelo** e escolha o formulário atual. Dê um nome fácil de reconhecer, selecione o setor e a finalidade e salve-o em Meus modelos.

Abra Meus modelos para usá-lo novamente. Você também pode importar modelos de um arquivo JSON criado por outra pessoa. Consulte o [guia de criação e reutilização de modelos](TEMPLATES.pt-BR.md).

## 8. Baixar os arquivos do seu site

Selecione **Exportar** na parte superior da tela.

![Tela de exportação do ZIP de instalação](images/export-en.png)

Para o primeiro formulário, escolha a opção de hospedagem web com PHP. Funciona em hospedagens com PHP 8.2 ou superior, HTTPS e armazenamento privado gravável para as respostas. Baixe o ZIP e guarde a chave de configuração exibida durante o download em local seguro.

- ZIP: os arquivos que executam o formulário no site. Extraia-o e envie seu conteúdo à hospedagem.
- JSON: o projeto editável para uso posterior. Não envie ao site.
- Chave de configuração: autoriza a configuração inicial na hospedagem. Não publique essa chave.

Se já tiver um serviço próprio para receber respostas, você pode usar a opção de API externa. Consulte o [contrato de API e integração para desenvolvedores](CONTRACT.pt-BR.md).

## 9. Colocar o formulário online

### Usar como uma página independente

1. Extraia o ZIP. Pelo painel da hospedagem ou programa de FTP, crie uma pasta nova, por exemplo, contact. Não sobrescreva um site existente.
2. Envie todos os arquivos extraídos para a pasta.
3. Abra `setup.php` no endereço web de instalação. Insira a chave de configuração, escolha o armazenamento de respostas e, se necessário, configure o envio de e-mails e seus destinatários. As respostas e credenciais devem ser armazenadas onde não possam ser baixadas diretamente pela web.
4. Abra o `index.html` instalado e envie uma resposta fictícia. Confira o armazenamento e os e-mails antes de convidar visitantes reais.

![Assistente de configuração inicial](images/setup-en.png)

### Incorporar o formulário a uma página existente

Abra a opção de incorporar em página existente na seção Exportar. Escolha um modo de exibição e o caminho da pasta do formulário. Copie o trecho de código gerado. Depois de enviar os arquivos extraídos, cole o trecho na posição desejada no corpo da página existente, não no head do HTML nem dentro de outro formulário.

Para o procedimento completo, consulte o [manual de instalação](INSTALL.pt-BR.md) e o [guia interativo de instalação](https://takumi-dev.github.io/portable-form-builder/install.html?ui=pt-BR).

![Guia de instalação](images/install-en.png)

## Mostrar apenas os campos em um site existente

Em Exportar, abra Incorporar em uma página existente e escolha **Apenas campos (sem moldura externa)**. O título, a capa, o fundo, a moldura e a sombra do formulário ficam ocultos, deixando o fundo do site visível. O formulário ocupa a largura disponível e herda a tipografia básica. Rótulos, campos, botão de envio, validação e confirmação permanecem; as cores dos campos e botões seguem o design escolhido.

Escolha Manter o design completo se desejar mostrar também o título, a capa e a moldura. A página independente não muda.

[Testar as duas aparências no exemplo](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=pt-BR)

| Apenas campos (sem moldura) | Design completo |
| --- | --- |
| ![Apenas campos (sem moldura)](images/embedded-fields-en.png) | ![Design completo](images/embedded-design-en.png) |

![Escolher o modo de exibição na exportação](images/embed-settings-en.png)

## 10. Lista de verificação antes de publicar

- [ ] O formulário instalado na hospedagem abre por HTTPS.
- [ ] Textos e botões são legíveis em computadores e celulares.
- [ ] Campos obrigatórios, opções, cálculos e telas de confirmação e conclusão funcionam conforme esperado.
- [ ] Uma resposta de teste chega ao armazenamento escolhido, e os e-mails necessários são entregues.
- [ ] Anexos, respostas, configurações e senhas não podem ser acessados diretamente por URL pública.
- [ ] A proteção contra spam está configurada, e os visitantes sabem como suas informações pessoais serão utilizadas.
- [ ] O JSON editável e a chave de configuração estão guardados com segurança.

Se os e-mails não chegarem, siga o [guia de configuração de e-mail e prevenção de spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=pt-BR).

Cada hospedagem tem configurações próprias de armazenamento, autenticação de e-mail e servidor. Uma prévia bem-sucedida não comprova que o formulário instalado está pronto para receber respostas.

[Manual de instalação](INSTALL.pt-BR.md) · [Criação de modelos](TEMPLATES.pt-BR.md) · [Privacidade e segurança](../SECURITY.pt-BR.md)
