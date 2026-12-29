# Verificação local (para desenvolvedores)

[English](LOCAL.md) · [日本語](LOCAL.ja.md) · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · Português (Brasil)

## Abrir o editor

### Arquivos e prévias

- Abra `dist/collection.html` para comparar os modelos com fotos.
- Mantenha index.html ao lado para o link do editor.
- Abra `dist/gallery.html` para uma visita guiada independente pelo editor para desktop, modelos, prévia para celular, ambos os modos de e-mail, guia de e-mail, exportação e guia de instalação.
- A visita guiada usa frames isolados.
- Use `dist/index.html` para editar, exportar e salvar designs.
- Escolha o idioma do editor no cabeçalho sem alterar o idioma do formulário.
- Os controles integrados e as mensagens do ambiente de execução seguem o idioma independente do formulário; textos escritos pelo usuário não são traduzidos.
- A configuração e os guias de instalação e e-mail estão disponíveis nos nove idiomas.
- A configuração de exemplo em `dist/setup-preview.html` não tem chave ativa, não aceita senha e não permite salvar ou enviar e-mail.

### Iniciar e parar o editor

Apenas para desenvolvimento, instale Node.js, npm e unzip. O editor no navegador e os formulários exportados não precisam de Node.js.

- **Requisitos de todos os testes automáticos (arquivo de bloqueio atual):** Node.js a partir de 22.22.2 na série 22.x, a partir de 24.15.0 na série 24.x ou a partir de 26.0.0. O intervalo é definido pelas dependências dos testes DOM.
- **Versões verificadas localmente:** Node 22.23.4 e 26.15.1 (build, testes de modelo e DOM e geração do site). Node 22.18.0 passou apenas no build e nos testes de modelo; não atende às condições de dependência do DOM.
- A CI usa Node 24 na matriz de versões do PHP e verifica separadamente o build, os testes automáticos e a geração do site com Node 22 e 26. Não é necessário fixar uma versão específica.

Para uma cópia limpa do repositório, execute os comandos abaixo.

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- Abra [o editor](http://127.0.0.1:4173/?ui=pt-BR), [a galeria](http://127.0.0.1:4173/gallery.html?ui=pt-BR) ou [a prévia da configuração](http://127.0.0.1:4173/setup-preview.html?ui=pt-BR).
- Interrompa o editor local com `docker compose stop editor`.
- Se Docker não conseguir alocar uma rede, use `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`.
- A porta HTTP fica vinculada ao loopback.
- Somente a pasta dist é servida.

## Executar as verificações de lançamento

- Use um computador de desenvolvimento com as dependências acima, Docker Compose funcional e os navegadores Playwright correspondentes.
- O comando de instalação de navegadores só é necessário uma vez por versão do Playwright.
- Imagens de contêiner e navegadores podem exigir download.

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### Escopo das verificações

- O comando compila o editor, verifica os arquivos do projeto, cria ZIPs de teste novos, verifica Compose, executa contêineres isolados de teste PHP CLI e HTTPS/SMTP, inicia os três mecanismos de navegador e examina os 84 ZIPs estáticos em dois tamanhos de janela.
- Também executa os testes nginx/FPM, inclusão PHP, concorrência limitada, frameworks e WordPress abaixo.
- Para MySQL, forneça uma sub-rede Docker privada livre (por exemplo, `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release`, depois de conferir as rotas do host e Docker) e coloque previamente as imagens MySQL e Apache necessárias no cache.
- Uma etapa com falha ou ignorada faz o comando terminar com código diferente de zero.
- Verificações independentes continuam.
- Apenas os nomes e resultados das etapas são gravados em `.tmp/verification.json`.
- Capturas do navegador ficam em `.tmp/screens/`.
- O teste de importação/ZIP no navegador com 300 campos registra também os tempos e tamanhos.
- Use apenas as imagens da execução atual.
- Mantenha o restante de `.tmp/` privado, pois contém uma chave temporária de configuração.
- Um resultado positivo ainda exige inspeção visual e testes separados de hospedagem e e-mail.

## Testar a exportação PHP

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### Testes PHP CLI e HTTPS

- A suíte DOM cria um arquivo em .tmp e o extrai antes desta etapa.
- O contêiner PHP 8.4 CLI lê essa exportação, verifica a sintaxe dos arquivos PHP, simula configuração e envios com CSV e SQLite, constrói mensagens com ambas as opções de criptografia SMTP e entrega uma mensagem local a um receptor de teste isolado.
- Não há chamada de e-mail externa.
- O teste adicional verify-http serve o ZIP real por HTTPS e testa a captura de e-mail local e SMTP STARTTLS/SMTPS com certificados verificados, usando credenciais fictícias; nenhum provedor real nem endpoint público é envolvido.
- O download das imagens requer conectividade na primeira execução.

### Testes sem Docker

- Para executar o mesmo teste de solicitações sem Docker, use PHP 8.2+ com mbstring, fileinfo, sessions, pdo_sqlite e proc_open.
- Execute `php tests/requests.php` na raiz do repositório.
- O teste CLI só é executado em um computador de desenvolvimento.
- O formulário exportado não requer proc_open.
- Use um host de homologação dedicado com HTTPS para concluir as etapas reais do [guia de instalação](INSTALL.pt-BR.md).

## Capturar imagens da tela

```sh
npm run screens
```

### Imagens da tela

- Isso inicia um contexto Playwright novo e offline e renderiza a compilação local com respostas em memória.
- Grava editor.png, editor-ja.png, mobile.png, templates.png, beauty.png, add-template.png, apply-design.png, bookings-mobile.png, preview-mobile.png, button-style.png, export.png, export-mobile.png, install.png, mail-help.png e setup.png em .tmp/screens.
- Verifica os limites de cada miniatura em larguras de desktop e celular.
- No macOS o script pode usar o Chrome instalado.
- Em outras plataformas, instale antes o navegador Playwright com `npx playwright install chromium`.
- Use somente dados de exemplo nas capturas.
- O teste nunca carrega seu perfil pessoal do navegador.

## Testes adicionais de compatibilidade e concorrência limitada

Use ZIPs de teste novos de `npm test && npm run test:dom`. Nenhum endpoint público é exposto.

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM e concorrência limitada

- O teste FPM usa as imagens PHP 8.3.36 FPM e nginx:alpine em cache, um volume dedicado e um namespace de loopback compartilhado sem rede.
- Executa configuração e envio HTTPS reais, CSV, SQLite, PHP mail local, verificações de dados privados e inclusão PHP em uma página existente, incluindo uma subpasta codificada em URL.
- Sua verificação de concorrência limitada lança 12 sessões independentes de cookies contra um limite de 10, verifica os resultados aceitos e rejeitados e compara o conjunto exato de comprovantes armazenados em CSV/SQLite.
- Não é um teste de carga ou vazão máxima.

### Incorporação em páginas existentes

- O teste de incorporação cria ZIPs reais pelo editor para namespace, inherit, shadow e iframe, extrai-os e carrega os trechos gerados em HTML simples e nos testes com as versões oficiais fixadas de CSS Bootstrap 5.3.9/Tailwind 4.3.5, em larguras de desktop e celular.
- As dependências de framework são exclusivas dos testes em .tmp/frameworks.
- Verifica transbordamento, estilo do host, IDs de rótulos duplicados, herança de tipografia e dois envios de formulário independentes; o receptor de API externa é simulado.
- Use `--system-chrome` somente para uma execução limitada no navegador instalado localmente.

### WordPress

- WordPress usa uma rede interna descartável e uma página local fictícia criada com o WP-CLI em cache.
- O navegador lê HTML e recursos gerados pelo WordPress por HTTPS real, usando uma ponte persistente exclusiva de CLI com validação de certificados no contêiner isolado, sem portas publicadas.
- Foi exercitado WordPress 7.1.5 com Twenty Twenty-Five.
- Blocos HTML personalizados contendo scripts exigem permissão para salvar HTML sem filtro; não altere funções públicas para contornar a filtragem do WordPress.
- As quatro incorporações de formulário estático são testadas com API HTTPS simulada, não com armazenamento PHP ativo no WordPress.
- O host ainda deve fornecer um diretório pai privado seguro e gravável para o pacote PHP.
- São testes opcionais de compatibilidade local; nunca modificam uma instalação WordPress ativa.

## Aceitação no provedor

- Use uma instalação HTTPS privada e descartável, com sua própria raiz de documentos.
- Verifique se o caminho não aponta para um site ativo.
- Use somente endereços autorizados e um remetente permitido pelo provedor.

```sh
npm run build
node tests/prepare-delivery.mjs
```

### Preparar as exportações de teste

- O segundo comando executa o editor local e cria dois ZIPs distintos de resposta única e as chaves privadas correspondentes em `.tmp/acceptance/`.
- Ele não envia nada.
- Mantenha os arquivos de chave fora do servidor web.
- Os nomes de arquivo identificam os testes pretendidos.
- Selecione o e-mail local ou SMTP no assistente correspondente.
- Teste-os de forma independente.

1. Extraia apenas o ZIP pretendido. Coloque-o em uma instalação de teste separada que não compartilhe o diretório público do site ativo e restrinja o acesso às partes autorizadas.
2. Para testar primeiro a notificação ao administrador, mantenha desativados o envio de teste da configuração e a resposta automática. Salve a configuração, insira endereços de teste autorizados e dados de exemplo e envie uma vez pela tela de confirmação. O envio de teste da configuração é um e-mail separado.
3. Verifique a caixa de entrada e a pasta de spam pelo marcador de teste do assunto. Se nenhuma mensagem chegar, não reenvie; inspecione os logs e devoluções do provedor. Examine os cabeçalhos de autenticação adicionados pelo servidor de e-mail receptor.
4. Para testar a resposta automática separadamente, configure Turnstile em um ambiente de teste novo. Verifique os endereços de destinatário e de resposta e planeje duas mensagens.
5. Remova a instalação de teste dedicada quando terminar. Trate os dados privados e credenciais associados de acordo com o procedimento do administrador. Nunca retenha a fonte de e-mails reais, as chaves ou os endereços no repositório.

### Inspeção offline opcional

- Para inspeção offline opcional, execute `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml` com o marcador exato exibido e o ID do serviço de autenticação do sistema de e-mail receptor.
- Use `--expect-reply` com ambas as mensagens para respostas e `--expect-reply-to` quando a opção correspondente estiver ativada.
- Isso verifica funções das mensagens, codificação e estrutura.
- Resume cabeçalhos Authentication-Results correspondentes sem validar assinaturas.
- Um resultado desconhecido é inconclusivo.
- Verifique separadamente o local de entrega, os resultados relatados e a exatidão dos endereços.

## Adicionar um idioma

- Registre o locale e seu rótulo no idioma nativo em `src/ui-locales.ts`.
- Traduza as strings do editor e dos diálogos em `src/dialog-locales.ts` e as mensagens integradas dos formulários em `src/runtime-locales.ts`.
- Mantenha `FORM_LOCALES` e `src/schema.mjs`/`src/schema.json` sincronizados; deixe os rótulos escritos pelo usuário e os textos dos modelos inalterados.
- Adicione uma variante do README e links de navegação, depois execute `npm test`, `npm run test:dom` e `npm run browser`.
- Traduza também a configuração e os guias de instalação e e-mail, bem como a documentação e as instruções para agentes do idioma adicional.
