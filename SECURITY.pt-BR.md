# Use seus formulários com segurança

[English](SECURITY.md) · [日本語](SECURITY.ja.md) · [简体中文](SECURITY.zh-Hans.md) · [繁體中文](SECURITY.zh-Hant.md) · [한국어](SECURITY.ko.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · Português (Brasil)

Com Portable Form Builder, você escolhe onde armazenar e como administrar as respostas e os dados pessoais. O desenvolvedor não recebe o design dos formulários nem as respostas dos visitantes.

## Onde os dados são armazenados?

| Dados | Onde são armazenados ou enviados |
| --- | --- |
| Design do formulário | No navegador durante a edição ou no JSON editável que você salvou |
| Respostas e anexos | No seu servidor, banco de dados, e-mail ou API externa conforme configurado |
| Credenciais de e-mail e banco de dados | No local privado indicado na configuração inicial do pacote PHP, inacessível diretamente pela web |

Para apenas experimentar o design, não é preciso preparar um destino de envio real. Quando você usa uma API externa ou Turnstile, há comunicação com esses serviços de acordo com a configuração.

## Medidas de segurança integradas

- Recebimento por HTTPS: as páginas públicas sem criptografia (HTTP) não aceitam respostas.
- Proteção da configuração inicial: é necessária a chave gerada durante o download. A tela fica bloqueada após concluir a configuração.
- Proteção das respostas: na versão PHP, respostas e anexos são armazenados fora da pasta pública. Os dados enviados também são validados no servidor.
- Proteção contra envios indesejados: token de envio de uso único, prevenção de duplicações e limite por IP, entre outras medidas. Também é possível configurar Cloudflare Turnstile.
- Envio de e-mail: ao usar SMTP externo, a comunicação é criptografada e o certificado é verificado.

## O que conferir antes de publicar

1. Verifique se o endereço do formulário abre por HTTPS.
2. Guarde a chave de configuração em local seguro e remova `setup.php` após configurar o formulário.
3. Confirme que o local de armazenamento das respostas não é acessível diretamente pelo navegador.
4. Use respostas fictícias para testar o armazenamento, as notificações e a resposta automática, e configure a proteção contra spam quando necessário.
5. Defina quem pode ler as respostas, o período de retenção e os procedimentos de exclusão e backup.

Veja o [guia ilustrado de instalação](docs/INSTALL.pt-BR.md) para conhecer os passos em detalhe.

## Cuidados ao tratar dados pessoais

- Os arquivos de dados e as credenciais são armazenados sem criptografia em repouso no servidor. Configure corretamente as permissões de acesso. Não há painel dedicado de administração de respostas nem exclusão automática ao fim do período de retenção.
- Em computadores compartilhados, não deixe o design em edição salvo no navegador. Desative o salvamento de rascunhos das respostas dos visitantes em formulários que coletam informações confidenciais.
- Remova metadados como localização e autoria de fotos e logotipos antes de importá-los.
- O tipo e tamanho dos anexos são verificados, mas não há análise antivírus nem quarentena. Desative anexos ou providencie verificações separadas conforme a necessidade.
- Na versão de API externa, a validação, armazenamento e controle de acesso às respostas são responsabilidade do serviço receptor.
- Ao comunicar problemas ou preocupações de segurança, não inclua respostas reais nem credenciais.

## Se encontrar uma vulnerabilidade

Para problemas gerais, abra uma [Issue](https://github.com/takumi-dev/portable-form-builder/issues). Para questões de segurança, use a opção **Report a vulnerability** na [página Security do GitHub](https://github.com/takumi-dev/portable-form-builder/security) para fazer uma comunicação privada, quando disponível. Se não estiver disponível, solicite um canal privado sem publicar detalhes em uma Issue. Use dados fictícios para descrever como reproduzir o problema.

## Implementação de segurança e detalhes de instalação (para desenvolvedores)

<details>
<summary>Especificações técnicas e cuidados do editor, PHP e API externa</summary>

### Editor

Carregue somente arquivos de projeto confiáveis. A importação valida o esquema v1, IDs dos campos, dependências ordenadas, codificações de imagens e CSS restrito. Os rótulos são escapados. HTML bruto, atributos de eventos, scripts arbitrários, imagens remotas e folhas de estilo arbitrárias ficam fora do formato de projeto. Ainda é necessário revisar atributos personalizados e textos no contexto do site de destino. Os formulários importados não controlam o URL de saída, as credenciais do servidor nem a configuração do destinatário.

As fotos e os logotipos fornecidos pelo usuário mantêm seus bytes originais. Remova informações de localização, autoria e outros metadados privados antes da importação. A verificação dos cabeçalhos das imagens não garante que elas sejam confiáveis.

O editor salva automaticamente o design no armazenamento local. A prévia nunca precisa de um endpoint real. Exclua os designs salvos em dispositivos compartilhados. Os rascunhos opcionais usam o armazenamento da sessão do visitante e omitem arquivos, assinaturas e linhas repetidas. Não ative rascunhos para dados sensíveis. Qualquer script na mesma origem pode lê-los. Considere públicos o HTML e JavaScript exportados, o JSON do projeto, os textos dos modelos, os dicionários de endereços e os URLs da API. O formulário exportado deve ser servido em uma origem HTTPS segura; uma página HTTP pública não segura exibe um aviso e não coleta respostas. Isso não substitui a configuração de HTTPS e de uma hospedagem confiável.

### Implantação com PHP

- São necessários HTTPS e um diretório privado gravável fora da raiz de documentos. O PHP não consegue deduzir aliases independentes de hosts e a presença de outros locatários. Confira essas condições antes da configuração. Não permita escrita por grupo ou por todos no diretório pai da raiz de documentos; o diretório privado deve ser acessível somente pelo proprietário. Caminhos inseguros devem bloquear o funcionamento, inclusive no modo exclusivo de e-mail. Mantenha a exibição de erros PHP desativada na configuração do servidor.
- Uma chave de configuração de uso único é gerada no download. A definição PHP contém seu resumo SHA-256. A página de configuração exige um token de sessão e a chave correspondentes antes de alterar parâmetros ou enviar e-mails de teste. Um arquivo de configuração bloqueia novas configurações. Remova setup.php após testar com sucesso. Não reutilize uma pasta com configuração privada anterior.
- Cookies de sessão, tokens de uso único limitados, um honeypot, um limite por IP armazenado em arquivo e Turnstile opcional protegem o endpoint. A resposta automática exige Turnstile. A verificação do Turnstile ocorre no servidor. Use uma chave de site restrita ao host pretendido. Esses controles precisam de testes em implantação real. Evite confiar em cabeçalhos de encaminhamento arbitrários.
- O PHP valida valores de forma independente, ignora respostas ocultas/desabilitadas e recalcula totais de números inteiros. Os valores SQL são passados por parâmetros vinculados. Trate as respostas armazenadas e os CSVs como dados não confiáveis. Importe o CSV como texto em programas de planilha. Os arquivos locais guardam texto simples. Defina políticas de acesso, retenção, exclusão e backup antes da implantação.
- O conteúdo enviado permanece não confiável mesmo após passar pelas verificações de MIME e tamanho. Os arquivos binários são armazenados fora da raiz web ou enviados como anexos. Não há varredura de malware, sanitização de documentos ou fluxo de quarentena. Desabilite os campos de arquivo quando precisar desses controles.
- A configuração do webhook ocorre no servidor. As requisições são restritas a HTTPS, IPv4 público, endereço fixado, porta 443 e sem redirecionamentos. Bloqueie separadamente as conexões de saída desnecessárias. Use somente um receptor controlado. O SMTP está restrito a um host IPv4 público e STARTTLS verificado na porta 587 ou TLS implícito na 465. Quando o envio local é selecionado, as credenciais SMTP são excluídas da configuração salva. Reply-To é opcional e usado somente nas notificações ao administrador. O MySQL é configurado pelo operador. Confirme a segurança do transporte do banco de dados com a hospedagem antes de usar.
- Um contador bloqueado serializa o recebimento. Armazenamento, entrega de notificações e contador não formam uma única transação. Revise delivery.log após falhas. Não há fila, garantia de entrega exatamente uma vez nem reparo automático de registros parcialmente gravados. Teste interrupções do processo e concorrência intensa antes de confiar em uma cota rígida.
- Namespacing e Shadow DOM são ferramentas visuais. Em páginas pai não confiáveis, isole o formulário em uma origem protegida separadamente, com uma política frame-ancestors apropriada, e verifique o comportamento dos cookies. O pacote da API externa delega toda a segurança e a autorização ao seu receptor.

</details>

## Referências para revisão

[OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [OWASP uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [OWASP SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [Validação do Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Filtros de validação do PHP](https://www.php.net/manual/en/filter.constants.validation.php)
