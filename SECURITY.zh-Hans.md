# 安心使用表单：安全与隐私

[English](SECURITY.md) · [日本語](SECURITY.ja.md) · 简体中文 · [繁體中文](SECURITY.zh-Hant.md) · [한국어](SECURITY.ko.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · [Português (Brasil)](SECURITY.pt-BR.md)

Portable Form Builder 允许表单创建者自行选择和管理回答及个人信息的保存位置。开发者不会接收表单的设计内容或回答。

## 数据保存在哪里？

| 数据 | 保存或发送的位置 |
| --- | --- |
| 表单设计 | 正在编辑的浏览器，或者自行保存的编辑用 JSON 文件 |
| 表单回答、附件 | 自行设置的服务器、数据库、电子邮件或外部 API |
| 邮件和数据库的登录凭据 | PHP 版初始设置时指定的、无法从网页直接访问的位置 |

如果只是体验表单设计，无需准备真实的接收端。使用外部 API 或 Turnstile 等服务时，会根据设置与相应服务通信。

## 内置的安全措施

- HTTPS 接收回答：未加密的公开 HTTP 页面不接收回答。
- 初始设置保护：需要下载时生成的安装密钥；完成设置后，初始设置页面将被锁定。
- 回答保护：PHP 版将回答与附件存放在网站公开目录之外，并在服务器端再次验证输入内容。
- 防止垃圾提交：提供一次性提交令牌、防重复提交、按 IP 限制提交频率等措施，也可设置 Cloudflare Turnstile。
- 邮件发送：使用外部 SMTP 时，通信采用加密方式，并验证证书。

## 公开前的检查清单

1. 确认表单的 URL 可以通过 HTTPS 打开。
2. 妥善保管安装密钥，并在完成设置后删除 `setup.php`。
3. 确认无法通过浏览器直接访问回答的保存位置。
4. 使用虚构的回答测试保存、通知及自动回复；根据需要设置防垃圾提交措施。
5. 事先确定回答的查看权限、保留期限、删除和备份方法。

具体操作请参阅[图文安装指南](docs/INSTALL.zh-Hans.md)。

## 处理个人信息时的注意事项

- 服务器上的保存文件和凭据以未加密形式存放，请正确设置服务器的访问权限。系统没有专门的回答管理界面，也不会在保留期限届满时自动删除回答。
- 使用共用电脑时，请勿将正在编辑的设计留在浏览器中。处理敏感信息的表单，应关闭访客输入内容的草稿保存功能。
- 照片或徽标可能含有位置信息、作者姓名等元数据，请在导入前移除。
- 系统会检查附件格式和大小，但不会进行病毒扫描或隔离。如有需要，请关闭附件功能，或另行检查附件。
- 使用外部 API 版时，回答的验证、保存和访问控制由接收端负责。
- 报告故障或安全隐患时，请勿包含真实回答或凭据。

## 发现安全漏洞时

一般故障请通过 [Issue](https://github.com/takumi-dev/portable-form-builder/issues) 反馈。如果发现安全问题，请前往 GitHub 的 [Security 页面](https://github.com/takumi-dev/portable-form-builder/security)，在提供「Report a vulnerability」功能的情况下进行私下报告。如果该功能不可用，请先询问私下联系方式，不要在公开 Issue 中披露细节。复现问题时请使用虚构数据。

## 安全措施的实现与部署细节（面向开发者）

<details>
<summary>构建器、PHP 和外部 API 的技术规范及注意事项</summary>

### 构建器

仅加载可信的项目文件。导入过程会验证 v1 Schema、字段 ID、依赖顺序、图片编码和受限的 CSS。标签经过转义。原始 HTML、事件属性、任意脚本、远程图片及任意样式表不属于项目格式。仍需要在实际目标网站的环境下审查自定义属性和文字。导入的表单不能控制对外发送 URL、服务器凭据或收件人配置。

用户提供的照片和徽标保留其原始字节。导入前请移除位置、作者等私人元数据。检查图片文件头并不意味着内容可信。

编辑器会在 localStorage 中自动保存设计。预览无需真实接收端。请删除共享设备上的保存设计。可选草稿使用访问者的 sessionStorage，不包括文件、签名和重复行。请勿对敏感数据启用草稿；同一来源上的任意脚本都可能读取草稿。导出的 HTML、JavaScript、项目 JSON、模板文字、地址字典和 API URL 都应视为公开内容。导出表单必须部署在安全的 HTTPS 来源；不安全的公开 HTTP 页面会显示提示，不会接收回答。这并不能替代 HTTPS 和可信托管的配置。

### 部署 PHP

- 必须使用 HTTPS，并准备文档根目录之外可写的私人目录。PHP 无法推断独立站点别名以及其他租户的情况，设置前要确认。切勿给文档根目录的父目录赋予组或任何用户的写权限；私人目录只能由所有者访问。不安全的路径应阻止设置，包括仅邮件模式。务必在服务器配置中禁用 PHP 错误显示。
- 下载时生成一次性的设置密钥，PHP 定义中只保留 SHA-256 摘要。更改配置或发送测试邮件前，设置页面要求匹配的会话令牌和密钥。配置文件生成后会锁定设置页面。测试成功后删除 setup.php。不要重用具有旧私人配置的目录。
- 会话 Cookie、受限的一次性令牌、蜜罐、基于文件的每 IP 频率限制和可选 Turnstile 保护接收端。自动回复需要 Turnstile，验证在服务器端进行。使用仅限目标主机名的站点密钥。这些措施需要实际部署测试。避免信任任意转发请求头。
- PHP 独立验证值，忽略隐藏或禁用的回答并重新计算整数总值。SQL 值使用绑定参数。不要信任已保存的回答或 CSV，使用电子表格软件时按纯文本导入 CSV。本地文件为明文；部署前设定访问、保留、删除和备份策略。
- 即使 MIME 和大小检查通过，上传内容仍不可信。二进制文件存放在 Web 根目录之外或作为邮件附件发送。本项目没有恶意软件扫描、文档净化或隔离流程。如需这些措施，请禁用文件输入。
- Webhook 由服务器端配置。仅允许 HTTPS、公共 IPv4、固定解析地址、端口 443，并禁止重定向。另行阻断不必要的出站通信。仅使用受控的接收端。SMTP 仅限公共 IPv4 主机，并使用证书验证的 587 端口 STARTTLS 或 465 端口隐式 TLS。选择本地邮件时不会保存 SMTP 凭据。Reply-To 为可选项，仅用于管理员通知。MySQL 由管理员配置；使用前请通过托管方验证数据库通信安全。
- 锁定计数器将接收过程串行化。数据保存、通知发送和计数器并非一个事务。失败后请检查 delivery.log。没有消息队列、严格一次送达保证或部分写入数据的自动修复机制。在依赖严格配额前，请测试进程中断和高并发情形。
- namespace 和 Shadow DOM 是视觉工具。对于不可信的父页面，请在单独受保护的来源部署表单，配置适当的 frame-ancestors 策略并验证 Cookie 行为。外部 API 包的所有安全及授权由接收端负责。

</details>

## 参考资料

[OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [OWASP 文件上传](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [OWASP SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [Turnstile 验证](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [PHP 验证过滤器](https://www.php.net/manual/zh/filter.constants.validation.php)
