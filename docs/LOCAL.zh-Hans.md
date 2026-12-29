# 本地检查（面向开发者）

[English](LOCAL.md) · [日本語](LOCAL.ja.md) · 简体中文 · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## 查看编辑器

### 文件与预览

- 打开 `dist/collection.html` 比较照片模板，同时保留旁边的 index.html 以便使用构建器链接。
- 打开 `dist/gallery.html` 可以在独立框架中浏览桌面编辑器、模板、手机预览、两种邮件方式、邮件指南、导出和安装指南。
- 使用 `dist/index.html` 进行编辑、导出和保存设计。
- 在顶部切换编辑器语言不会改变表单语言。
- 标准运行时操作控件和消息使用独立的表单语言，用户自定义文字不会翻译。
- `dist/setup-preview.html` 为示例设置，无真实密钥、不接受密码、也无法保存或发送邮件。

### 启动和停止编辑器

仅开发时需要 Node.js、npm 和 unzip。使用网页版构建器或部署导出的表单不需要 Node.js。

- **全部自动测试的依赖条件（当前锁定文件）：** 22.x 中的 Node.js 22.22.2 及以上、24.x 中的 24.15.0 及以上，或 26.0.0 及以上。此范围由 DOM 测试依赖决定。
- **实际验证版本：** Node 22.23.4 和 26.15.1（构建、模型和 DOM 测试、网站生成）。Node 22.18.0 只通过了构建和模型测试；不满足 DOM 测试的依赖条件。
- CI 在各 PHP 版本的检查中使用 Node 24，并另外使用 Node 22 和 26 检查构建、自动测试和网站生成。不必固定为某个版本。

新检出的仓库请执行：

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- 打开[构建器](http://127.0.0.1:4173/?ui=zh-Hans)、[画面演示](http://127.0.0.1:4173/gallery.html?ui=zh-Hans)或[设置预览](http://127.0.0.1:4173/setup-preview.html?ui=zh-Hans)。
- 使用 `docker compose stop editor` 停止本地编辑器。
- 如果 Docker 无法分配网络，可改用 `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`。
- HTTP 端口绑定至回环，仅提供 dist 文件夹。

## 执行发布前检查

- 使用已安装上述依赖、Docker Compose 和匹配的 Playwright 浏览器的开发机。
- 每个 Playwright 版本仅需首次执行一次浏览器安装命令。
- 可能需要下载容器镜像和浏览器。

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### 发布检查内容

- 该命令会构建编辑器、验证项目文件、创建新的测试 ZIP、检查 Compose、运行隔离的 PHP CLI 与 HTTPS/SMTP 测试容器、启动三种浏览器引擎，并检查全部 84 个静态 ZIP 在两种视口尺寸的显示。
- 还执行下述 nginx/FPM、PHP include、有限并发、框架及 WordPress 检查。
- MySQL 需要指定未使用的私人 Docker 子网（例如核对宿主和 Docker 的路由后执行 `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release`），并先缓存所需 MySQL、Apache 镜像。
- 任何一步失败或跳过，命令均以非零状态退出，独立的测试仍会继续。
- 仅阶段名称与结果写入 `.tmp/verification.json`。
- 浏览器截图写入 `.tmp/screens/`。
- 300 字段的浏览器导入／ZIP 测试也记录耗时及大小。
- 仅使用本次运行的图片。
- 其余 `.tmp/` 保持私人状态，因为包含临时设置密钥。
- 全部通过后仍需目视检查，并分别验证托管环境和邮件。

## 测试 PHP 导出

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### PHP CLI 与 HTTPS 测试

- DOM 测试在此之前于 .tmp 创建压缩包并解压。
- PHP 8.4 CLI 容器读取这一导出结果、检查 PHP 语法、用 CSV 和 SQLite 模拟设置及提交，构建包含两种 SMTP 加密方式的邮件，并向隔离测试接收器传递本地邮件。
- 不会呼叫外部邮件服务。
- 额外 verify-http 测试会通过 HTTPS 提供真实 ZIP，使用合成凭据验证本地邮件捕获及通过证书验证的 SMTP STARTTLS/SMTPS。
- 不会涉及真实服务商或公开接收端。
- 首次获取镜像需要联网。

### 不使用 Docker 的测试

- 不使用 Docker 执行相同请求测试时，使用带有 mbstring、fileinfo、sessions、pdo_sqlite 和 proc_open 的 PHP 8.2+。
- 从仓库根目录运行 `php tests/requests.php`。
- CLI 测试仅在开发机运行，导出的表单不需要 proc_open。
- 请在独立的 HTTPS 测试主机按[安装指南](INSTALL.zh-Hans.md)完成实际安装。

## 截取画面

```sh
npm run screens
```

### 截图输出

- 启动一个新的离线 Playwright 上下文，以内存响应渲染本地构建结果，将 editor.png、editor-ja.png、mobile.png、templates.png、beauty.png、add-template.png、apply-design.png、bookings-mobile.png、preview-mobile.png、button-style.png、export.png、export-mobile.png、install.png、mail-help.png、setup.png 写入 .tmp/screens，并检查桌面及手机宽度下每个缩略图的边界。
- macOS 可使用已安装的 Chrome；其他平台请先执行 `npx playwright install chromium` 安装浏览器。
- 截图中仅使用示例数据。
- 测试绝不会加载个人浏览器配置。

## 额外兼容性和有限并发检查

使用 `npm test && npm run test:dom` 产生的新 ZIP。不会暴露公开接收端。

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM 与有限并发

- FPM 测试使用已缓存的 PHP 8.3.36 FPM、nginx:alpine 镜像、专用卷以及无网络的共享回环命名空间。
- 实际执行 HTTPS 设置与提交、CSV、SQLite、本地 PHP 邮件、私人数据验证和在已有页面的 PHP include（含 URL 编码子文件夹）。
- 有限并发检查启动 12 个独立 Cookie 会话针对上限 10 进行提交，验证受理和拒绝结果，并对比 CSV/SQLite 中保存的精确回执集合。
- 这不是最大吞吐量或负载测试。

### 嵌入现有页面

- 嵌入测试通过编辑器分别生成 namespace、inherit、shadow、iframe 的实际 ZIP，解压后，将生成的代码装载到桌面和手机宽度的纯 HTML 页面以及锁定的官方 Bootstrap 5.3.9/Tailwind 4.3.5 CSS 测试环境中。
- 框架依赖仅用于 .tmp/frameworks 测试。
- 检查溢出、宿主样式、重复标签 ID、文字样式继承和两次独立表单提交；外部 API 接收器为模拟服务。
- 只有需要验证本地安装的浏览器时才使用 `--system-chrome`。

### WordPress

- WordPress 使用一次性的内部网络和缓存 WP-CLI 创建虚构本地页面。
- 浏览器通过隔离容器内仅 CLI 可访问且经过证书验证的持久桥接读取真实 HTTPS WordPress 生成的 HTML 和资源，无对外公开端口。
- 测试了 WordPress 7.1.5 和 Twenty Twenty-Five。
- 含有脚本的自定义 HTML 区块需要保存未过滤 HTML 的权限，请勿通过更改公开角色权限绕过 WordPress 过滤。
- 四种静态嵌入使用模拟 HTTPS API 测试，不是在 WordPress 上使用真实 PHP 存储。
- 托管环境仍需为 PHP 包提供安全且可写的私人父目录。
- 这些是可选本地兼容性检查，不会修改真实运行中的 WordPress 安装。

## 实际邮件送达测试

使用文档根目录独立、内部访问限定、可丢弃的 HTTPS 测试安装；确认该路径不指向任何运行中的网站。仅使用经授权的地址及服务商允许的发件人。

```sh
npm run build
node tests/prepare-delivery.mjs
```

### 准备测试导出

- 第二条命令运行本地编辑器，在 `.tmp/acceptance/` 下创建两个各仅能提交一次的独立 ZIP 及匹配的私人密钥。
- 它不会发送任何消息。
- 不要将密钥文件置于 Web 服务器。
- 根据文件名确定测试目标，在相应向导选择本地邮件或 SMTP，并分别测试。

1. 仅解压目标 ZIP。放在与真实网站不共享公开目录的独立测试安装中，并限制访问权限。
2. 先测试管理员通知时，保持设置页面的测试发送和自动回复关闭。保存配置，输入已授权的测试邮箱和示例数据，在确认画面仅发送一次。设置页面的测试发送是另一封独立邮件。
3. 在收件箱、垃圾邮件文件夹检查主题内的测试编号。如未送达，不要再次发送，应查看邮件服务商记录和退信，并检查接收服务器添加的身份验证头。
4. 单独测试自动回复时，在新测试环境配置 Turnstile。确认收件及回复地址，规划两封邮件。
5. 测试结束后移除专用安装，按管理员流程处理对应的私人数据及凭据。切勿在仓库保存真实邮件原文、密钥或地址。

### 可选离线检查

- 若要补充离线检查，运行 `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml`，并使用命令行输出的精确测试编号及接收系统的身份验证服务 ID。
- 回复的两封邮件使用 `--expect-reply`，启用了 Reply-To 时使用 `--expect-reply-to`。
- 验证邮件角色、编码及结构，汇总匹配的 Authentication-Results 头，不验证签名本身。
- 未知结果为不确定；另行确认送达位置、报告的结果以及地址的正确性。

## 添加语言

- 在 `src/ui-locales.ts` 注册语言区域代码及本地语言标签。
- 翻译编辑器字符串、`src/dialog-locales.ts` 中的对话框字符串以及 `src/runtime-locales.ts` 中表单的内置消息。
- 保持 `FORM_LOCALES` 与 `src/schema.mjs`、`src/schema.json` 同步，不自动改变自定义标签和模板文字。
- 为新语言添加 README 和各页面文档及导航链接，更新设置和安装／邮件指南文本，生成对应语言的 AI 制作说明，再执行 `npm test`、`npm run test:dom` 和 `npm run browser`。
