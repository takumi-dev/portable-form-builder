# 从制作表单到发布

[English](INSTALL.md) · [日本語](INSTALL.ja.md) · 简体中文 · [繁體中文](INSTALL.zh-Hant.md) · [한국어](INSTALL.ko.md) · [Español](INSTALL.es.md) · [Français](INSTALL.fr.md) · [Deutsch](INSTALL.de.md) · [Português (Brasil)](INSTALL.pt-BR.md)

无需安装专门的软件，您就可以在浏览器中制作表单，然后安装到自己的网站上。

**[在在线演示中立即制作表单](https://takumi-dev.github.io/portable-form-builder/?ui=zh-Hans)**

在线演示就是可以实际使用的表单制作工具，不仅能预览，还能直接下载部署所需的 ZIP 文件。无需注册账号。

## 1. 制作表单

选择喜欢的模板，修改问题、配色和布局，也可以在预览中确认手机端的显示效果。详细操作请参阅[表单编辑操作手册](USER-GUIDE.zh-Hans.md)。

![模板列表（英文界面示例）](images/templates-en.png)

![表单编辑画面（英文界面示例）](images/editor-en.png)

## 2. 下载制作好的表单

打开编辑器中的「导出」，选择「网站托管 · PHP」，点击「下载 ZIP」。

![选择导出方式](images/export-en.png)

下载时显示的 **安装密钥（Setup key）** 是之后设置服务器时需要输入的一次性密钥，请妥善保存在自己电脑的安全位置。ZIP 文件内只有用于验证密钥的信息，不包含密钥本身。

如果不慎丢失密钥，请在完成初始设置前重新导出，使用新的 ZIP 和密钥。

## 3. 将表单上传到服务器

### 需要准备的环境

- 能运行 PHP 8.2 或更高版本的虚拟主机（需启用 sessions、mbstring、fileinfo）。
- 网站 URL 支持 HTTPS（SSL）。
- 在服务器公开目录之外具有可写权限的数据存储位置。

在主机管理面板中启用 PHP 和 SSL。无需 SSH、npm 或 Composer。如果使用的是不能执行 PHP 的静态网站托管，请选择外部 API 版。已有的主机合同或账号可以继续使用，无需另外注册。

### 上传哪些文件

在电脑上解压 ZIP，再打开虚拟主机的文件管理器或文件传输软件（推荐加密的 FTPS 或 SFTP）。不要覆盖已有网站，新建一个例如 `contact` 的文件夹，**上传解压后的所有文件和文件夹。**

示例：

```text
public_html/
  contact/
    index.html      ← 表单页面
    setup.php       ← 初始设置
    mail/           ← 邮件功能
    …               ← 其他随附文件也全部上传
```

原 ZIP 文件、可编辑的 JSON、记下的安装密钥和密码请保留在自己电脑的安全位置，不需要放到可公开访问的网站目录。

在编辑器的「导出」中选择「打开安装指南」，或在浏览器打开 ZIP 中的 `install.html`。您可以按照五步清单逐项完成操作。URL 输入栏可帮助您生成实际地址的示例，不会自动检查服务器是否已经设置完毕。

![安装步骤和 URL 示例](images/install-en.png)

## 4. 进行初始设置

假设表单安装于 `https://example.org/contact/`，请在浏览器打开 `https://example.org/contact/setup.php`。将 example.org 替换成您自己的域名。

1. 确认页面显示的 PHP 和存储位置的检查结果。
2. 输入下载 ZIP 时记下的安装密钥。
3. 选择回答的保存方式。初次使用推荐 CSV，可以直接在电子表格软件中查看。
4. 如需邮件通知，请填写收件地址。如果不需要邮件，可选择不发送；选择仅邮件模式时必须设置发送方式。

**请保证回答、附件与设置文件保存于无法从 Web 直接访问的位置。** 如果一台服务器上有多个网站，应确认无法通过任何站点的 URL 或别名访问这些文件。如果不清楚，请向主机服务商确认。

## 5. 设置邮件通知（需要时）

| 选项 | 适用情况 |
| --- | --- |
| 虚拟主机邮件（PHP mail） | 使用主机服务商提供的 PHP 邮件功能 |
| 外部 SMTP | 合同服务商或邮件提供商提供邮件服务器名称、用户名等信息 |
| 不发送邮件 | 仅保存表单回答 |

采用 SMTP 时，按照邮件服务商的说明选择 587 端口的 STARTTLS 或 465 端口的 TLS。只在初始设置页面输入密码。邮件凭据会以明文保存在公开目录之外。

![初始设置页面的邮件发送方式](images/setup-en.png)

点击「向管理员发送测试邮件」，查看自己的收件箱。此操作仅发送一封固定内容的管理员确认邮件。如果没有收到，请同时查看垃圾邮件文件夹。

**[邮件设置与防止进入垃圾邮件的指南](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=zh-Hans)**

![未收到邮件时的排查画面](images/mail-help-en.png)

## 6. 防止恶意批量发送（Turnstile）

Cloudflare Turnstile 是帮助减少自动程序批量发送及垃圾咨询的工具。若使用自动回复功能，必须进行配置。即使没有在 Cloudflare 管理域名，也可以使用。

### 获取两个密钥

1. 登录 [Cloudflare 管理面板](https://dash.cloudflare.com/)。如果还没有账号，请先创建。
2. 打开 Turnstile，选择 **Add widget（添加小组件）**。
3. 输入名称（例如：联系表单）。按照实际部署地区和服务范围选择区域；中国大陆以外的部署请选择 Rest of World，涉及中国大陆时按服务适用条件选择。
4. 注册将要安装表单的域名。如果部署在 `https://example.org/contact/`，仅输入 `example.org`。不需要输入 https:// 或 /contact/。
5. 模式通常选择 **Managed（托管模式）**，然后点击 Create（创建）。
6. 记下页面显示的 **Site key（站点密钥）** 和 **Secret key（机密密钥）**。机密密钥切勿公开。

最新的操作方式和画面可参阅 [Cloudflare 官方设置指南](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/)。

### 在表单中配置

打开初始设置页面末尾的「Cloudflare Turnstile / Webhook」，分别粘贴获得的两个密钥。不使用 Webhook 时，对应输入栏可留空。

![输入 Turnstile 站点密钥和机密密钥的位置](images/turnstile-en.png)

尝试从实际安装的表单发送测试回答，确认可以正常接收。[官方测试密钥](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)仅供测试；正式公开的表单必须使用自己的 widget 密钥。

## 7. 发布表单

确认存储位置后，勾选确认项并保存设置。初始设置完成后，设置页面将无法再次打开（显示 404）。

打开表单 URL（例如：`https://example.org/contact/index.html`），填写一条虚构回答并发送，核对回答保存情况和邮件送达。如果使用自动回复，请输入自己管理的邮箱地址，确认自己能够收到回复。

![手机端表单显示示例](images/mobile-en.png)

确认无误后，删除 `setup.php`，即可通过网站或社交平台分享表单的 URL。不要把回答的 CSV 文件等移到公开目录中。

## 在现有网页中仅显示输入项

在导出界面打开“嵌入现有页面”，选择 **仅显示输入项（无外框）**。表单标题、封面、背景、外框和阴影会隐藏，保留网站背景。表单使用页面可用宽度并继承基本字体。问题标签、输入项、提交按钮、验证和确认页面均保留，输入项及按钮颜色仍采用表单设置。

如果还希望显示表单标题、封面和外框，请选择保留完整表单设计。独立页面不受影响。

[在实际示例中切换两种显示效果](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=zh-Hans)

| 仅显示输入项（无外框） | 完整表单设计 |
| --- | --- |
| ![仅显示输入项（无外框）](images/embedded-fields-en.png) | ![完整表单设计](images/embedded-design-en.png) |

![在导出界面选择显示方式](images/embed-settings-en.png)

## 问题排查

| 症状 | 首先确认 |
| --- | --- |
| 无法打开表单页面 | URL、文件上传目的地，以及 PHP 和 HTTPS 设置 |
| 初始设置无法继续 | 安装密钥、PHP 版本、存储位置 |
| 没有收到邮件 | 收件人地址、垃圾邮件文件夹、[邮件设置和防垃圾邮件指南](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=zh-Hans) |
| 无法提交 | HTTPS、接收期限、必填字段、Turnstile、附件大小 |

安全措施与回答、个人信息的处理方式，请参阅[安全使用表单](../SECURITY.zh-Hans.md)。

## 详细安装条件与嵌入方式（面向开发者）

<details>
<summary>服务器环境、外部 API、现有网站嵌入、错误代码详情</summary>

PHP 版要求 PHP 8.2+（sessions、mbstring、fileinfo）、HTTPS、公开目录之外可写的私人存储位置及直接对应真实目录的 URL。对于静态托管请选择外部 API 版。外部 API 版包含专用的 `install.html`，表单和接收端都需要 HTTPS。由接收端配置保存回答、邮件通知和授权机制。

请为新的表单使用新目录，不要将同一旧目录用于其他表单。妥善管理原有的私人配置和回答，并提前备份。如果丢失安装密钥，在初始设置前重新导出并使用新的 ZIP。已经完成安装后，请勿随意删除文件来重复设置。

如果共享服务器具有嵌套的 public_html 目录，则保存位置位于最外层 public_html 之外。请确认任何站点别名均无法访问。从旧版本升级时，设置会因 `storageMigration` 被阻止，直至将现有私人目录安全迁移到所有公开目录之外。备份数据，不要删除或覆盖。

CSV 的准确存储位置是私人区域内的 `.portable-…` 文件夹，可能需要显示隐藏文件。使用 CSV 时，通过虚构测试回答验证仅新增一行。在 WordPress 中，使用可信管理员权限管理自定义 HTML 区块，将 script 或 iframe 放于 HTML 正文中，不要放在 head 或其他表单内。按照网站调整 iframe 高度。[导出和数据规范（面向开发者）](CONTRACT.zh-Hans.md)

### 错误代码详情

| 症状 | 处理方式 |
| --- | --- |
| 缺少扩展 | 启用 mbstring 和 fileinfo；对应数据库使用 PDO SQLite 或 PDO MySQL。Turnstile 和 Webhook 需要 cURL。 |
| 503 或私人文件夹错误 | 检查文档根目录、open_basedir、所有者及父目录权限。切勿使用 777 或将数据移入 Web 根目录。如果虚拟主机不满足要求，请使用静态包及可信 API。 |
| 403 / 请求被拒绝 | 检查 HTTPS、Cookie、安装密钥、接收开始及结束时间、Turnstile、会话期限。先检查是否已受理，再重新加载以获得新令牌。 |
| 409 或 429 | 检查接收总数限制、设置锁定或十分钟请求窗口。 |
| 422 | 检查必填字段、整数范围、选项及文件大小。检查服务器上传限制、post_max_size 和 max_input_vars。 |
| 邮件未到 | 检查私人 delivery.log、许可发件人、SMTP 凭据及端口。保存回答后发送失败，不会自动再次发送。 |

更改凭据和删除回答需要访问私人文件。切勿为了重新设置而随意删除已完成安装的文件。邮件发送失败时，请检查私人存储区域内的 delivery.log。

</details>
