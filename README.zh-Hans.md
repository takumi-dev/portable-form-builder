# Portable Form Builder

[English](README.md) · [日本語](README.ja.md) · 简体中文 · [繁體中文](README.zh-Hant.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md)

**[打开在线表单编辑器](https://takumi-dev.github.io/portable-form-builder/?ui=zh-Hans)**

[官方网站](https://takumi-dev.github.io/portable-form-builder/site/?lang=zh-Hans) · [试用网页内嵌表单](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=zh-Hans) · [图文使用手册](https://takumi-dev.github.io/portable-form-builder/site/guide/zh-Hans.html)

您可以直接在在线演示中制作表单、预览效果，并下载用于安装的 ZIP 文件。不需要在电脑安装软件。

**自由设计，完整导出，自主部署。**

在浏览器中制作联系表单、预约表单、申请和多步骤问卷。完成后可下载文件并安装到自己的网站或虚拟主机，也能将表单显示在已有网页中。

无需注册账号，即可使用从设计到导出的所有功能，没有导出次数限制或强制品牌标识。

## 在自己的电脑上使用编辑器（下载版）

除了直接使用在线版，也可以将编辑器下载到自己的电脑使用。

1. [下载已构建、可直接使用的 ZIP](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip)。
2. 解压下载的 ZIP 文件。
3. 双击解压文件夹中的 `index.html`，用浏览器打开。

不需要安装 Node.js、npm 或输入命令。此 ZIP 是编辑器本身。制作完成的表单安装包需要在编辑器的 **导出** 功能中另外下载。

## 可以做什么

- **自由设计。** 调整字段位置、间距、字体、颜色和响应式布局，从 84 个模板开始，也可以[添加、导入并保存自己的模板](https://takumi-dev.github.io/portable-form-builder/site/templates/zh-Hans.html)，反复使用。
- **嵌入现有网站。** 将完成的表单作为独立页面使用，或显示在已有网站的页面中。[安装与嵌入说明](https://takumi-dev.github.io/portable-form-builder/site/install/zh-Hans.html)。
- **由您掌控数据。** 安装表单后，您可以通过电子邮件接收回答，也可以将回答保存至 MySQL 数据库、CSV 文件或 SQLite。表单部署在自己管理的服务器上，只要正确配置安全措施，就可以自行管理数据。
- 支持条件字段、计算、确认页、附件、数据保存和邮件通知，无导出次数限制或强制品牌标记。
- 编辑器界面语言与表单运行时语言是独立设置，均可选择英语、日语、简体中文、繁体中文、韩语、西班牙语、法语、德语和巴西葡萄牙语，共 9 种语言。更改界面语言不会自动翻译您编写的字段、提示或已有模板。安装和邮件设置向导也支持这 9 种语言。

## 界面预览（以下截图为英文版）

![桌面表单编辑器](docs/images/editor-en.png)

| 手机预览 | 部署 ZIP 导出 | 初次设置 |
| --- | --- | --- |
| ![移动设备预览](docs/images/mobile-en.png) | ![ZIP 导出设置](docs/images/export-en.png) | ![服务器上的初次设置向导](docs/images/setup-en.png) |

正式收集回答前，请在自己的部署环境中确认 HTTPS、私有存储、防滥用措施和邮件送达。不要在编辑器或项目 JSON 中保存密码、密钥或其他敏感信息。

[从制作表单到发布](https://takumi-dev.github.io/portable-form-builder/site/install/zh-Hans.html) · [编辑器操作手册](https://takumi-dev.github.io/portable-form-builder/site/guide/zh-Hans.html) · [个人信息与安全](https://takumi-dev.github.io/portable-form-builder/site/security/zh-Hans.html)

[邮件设置与防垃圾邮件指南](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=zh-Hans)

## 在现有网页中仅显示输入项

在导出界面打开“嵌入现有页面”，选择 **仅显示输入项（无外框）**。表单标题、封面、背景、外框和阴影会隐藏，保留网站背景。表单使用页面可用宽度并继承基本字体。问题标签、输入项、提交按钮、验证和确认页面均保留，输入项及按钮颜色仍采用表单设置。

如果还希望显示表单标题、封面和外框，请选择保留完整表单设计。独立页面不受影响。

[在实际示例中切换两种显示效果](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=zh-Hans)

| 仅显示输入项（无外框） | 完整表单设计 |
| --- | --- |
| ![仅显示输入项（无外框）](docs/images/embedded-fields-en.png) | ![完整表单设计](docs/images/embedded-design-en.png) |

## 模板

内置 84 个可编辑的起点，其中 80 个带有照片。您可以按行业、用途及表单语言筛选，先预览再应用设计或替换整个表单。模板保留其原始语言，修改其中的文字即可适合目标读者。

**[交互式模板图库](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=zh-Hans)** · [照片和模板编辑说明](https://takumi-dev.github.io/portable-form-builder/site/templates/zh-Hans.html)

![模板浏览器](docs/images/templates-en.png)

| 企业咨询 | 会议报名 |
| --- | --- |
| ![企业咨询表单模板](docs/images/template-1-en.png) | ![会议报名表单模板](docs/images/template-2-en.png) |

## 开始使用

1. [打开在线表单编辑器](https://takumi-dev.github.io/portable-form-builder/?ui=zh-Hans)，选择一个模板或开始新表单。
2. 添加、选择并修改问题，设置名称、宽度、必填项、样式和颜色。在预览中检查不同屏幕尺寸和确认页面。预览不会提交真实回答。
3. 将项目 JSON 保存在电脑中，以便以后再次编辑。并通过「导出」直接下载部署 ZIP。
4. 在主机上新建文件夹，上传 ZIP 解压后的所有内容。使用 PHP 版时，将导出时显示的安装密钥妥善记录在电脑中。使用安装密钥前往设置页面，选择回答的保存和邮件通知方式，确认可以安全接收回答后再公开表单。

**[查看完整的操作手册](https://takumi-dev.github.io/portable-form-builder/site/guide/zh-Hans.html)** · **[逐步安装和发布表单](https://takumi-dev.github.io/portable-form-builder/site/install/zh-Hans.html)**

## 已测试环境

开发期间已在以下环境中验证功能：

- **屏幕尺寸和浏览器：** 在 Mac 上使用 Chrome、Firefox 和 Safari 检查电脑和手机屏幕宽度的显示效果。自动化测试还使用了 Chromium、Firefox 和 WebKit。
- **网站托管：** 在支持 HTTPS 的共享主机上安装表单，并验证 PHP 8.2–8.5、Apache 和 nginx/PHP-FPM 环境。
- **保存回答：** CSV 文件、SQLite、MySQL 和 MariaDB 数据库。
- **嵌入现有网站：** 普通 HTML 网页、WordPress、Bootstrap 和 Tailwind。
- **源代码构建（面向开发者）：** Node.js 22.23.4 和 26.15.1 的构建及自动化测试已通过，GitHub Actions 中也验证了 24 版本。详情请参阅[开发者指南](docs/LOCAL.zh-Hans.md)。

正式收集回答之前，请先在自己的网站上安装表单，测试提交和邮件接收等功能。

遇到问题时，请在 [Issue](https://github.com/takumi-dev/portable-form-builder/issues) 中提供浏览器、PHP 版本及复现步骤，不要附上真实回答或凭据。安全漏洞请按[安全说明](https://takumi-dev.github.io/portable-form-builder/site/security/zh-Hans.html)私下报告。

## 开发者资料

<details>
<summary>本地运行、部署与嵌入、技术规范和测试</summary>

### 从源代码构建（面向开发者）

如果需要修改源代码并自行构建编辑器，请按以下步骤操作。直接使用下载版无需进行这些操作。

1. 在 [GitHub 仓库](https://github.com/takumi-dev/portable-form-builder)选择 Code → Download ZIP 并解压源代码，或运行 `git clone https://github.com/takumi-dev/portable-form-builder.git`。
2. 从 [Node.js 官方网站](https://nodejs.org/)安装 LTS（长期支持）版本，通常会一并安装 npm。
3. 打开终端（Windows 可以使用 PowerShell），检查安装是否成功：

   ```sh
   node -v
   npm -v
   ```

4. 在终端切换至包含 `package.json` 的项目文件夹，依次运行：

   ```sh
   npm ci
   npm run build
   ```

5. 构建完成后，在浏览器打开生成的 `dist/index.html`，或通过 HTTPS 提供 `dist/`。

### 部署与嵌入

将解压后的表单放入现有网站同源的 HTTPS 路径，例如 `contact/`。在 HTML 正文内（而不是另一个表单内部）添加：

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

可以用 `data-mode="shadow"` 隔离宿主网站的 CSS，或使用 iframe。静态 API 模式发送 multipart/form-data；您的服务端需实现权限校验、防滥用、限流、数据存储和通知。不要在 URL 中包含 API 密钥。

### 技术规范及许可证

[运行时契约](docs/CONTRACT.zh-Hans.md) · [版本 1 JSON 结构](src/schema.json) · [模板制作规则（面向开发者）](docs/TEMPLATE-AGENT.zh-Hans.md) · [第三方许可证](docs/THIRD-PARTY.zh-Hans.md) · [更新记录](CHANGELOG.zh-Hans.md)

项目自身代码采用 MIT 许可证。第三方组件仍遵循各自的许可证（如随附的 PHPMailer 采用 LGPL-2.1），再分发时应保留相关许可证与版权声明。 [MIT](LICENSE) · [PHPMailer](vendor/mail/LICENSE)

[本地预览、Docker 及测试步骤](docs/LOCAL.zh-Hans.md)

</details>

在 npm 项目中运行 `npm install portable-form-builder`，然后在浏览器打开 `node_modules/portable-form-builder/dist/index.html`。无需构建；此软件包提供预构建的浏览器文件，而非 JavaScript 导入 API。
