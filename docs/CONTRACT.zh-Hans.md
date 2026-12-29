# 项目和运行时规范（面向开发者）

[English](CONTRACT.md) · [日本語](CONTRACT.ja.md) · 简体中文 · [繁體中文](CONTRACT.zh-Hant.md) · [한국어](CONTRACT.ko.md) · [Español](CONTRACT.es.md) · [Français](CONTRACT.fr.md) · [Deutsch](CONTRACT.de.md) · [Português (Brasil)](CONTRACT.pt-BR.md)

| 模块 | API | 返回结果／行为 |
| --- | --- | --- |
| src/templates.ts | template(index = 0) | 字段 ID 唯一的新 Project。索引为 0–83，最初 0–19 的顺序不变。 |
| src/model.ts | field(type, label?, hint?, width = 12) | 具有稳定 ID、布局宽度和可选选项的 Field。 |
| src/model.ts | parse(json) | 经过验证的 v1 Project，否则抛出异常。输入最多 6,000,000 个 UTF-8 字节、300 个字段，每个字段最多十个条件。 |
| src/render.ts | render(root, project, key, editing?, endpoint?, external?, hills?, instance?) | 挂载至 HTMLElement。没有 endpoint 时不会通过网络发送。key 必须是不同且安全的 CSS 类名。 |
| src/render.ts | visible(field, values), calculate(field, input) | 可见性布尔值或整数的字符串。缺少数值或结果不安全时为空。 |
| src/style.ts | styles(project, key, hills, inherit?, device?) | 作用域限定的 CSS。最后的 device 覆盖用于编辑器。 |
| src/export.ts | buildZip(project, api, mode, setupLang?) | 返回字节和设置密钥的浏览器 Promise。PHP 版的 api 传入 null。可选设置语言默认为表单语言；编辑器传入界面语言，与公开表单语言相互独立。需要构建时资源和 Web Crypto。 |
| src/export.ts | snippet(path, mode, api) | 嵌入代码字符串。路径末尾使用斜杠，不得含有用户提供的可执行内容。 |

表单语言和编辑器界面语言相互独立。Project 的 lang 支持 `en`、`ja`、`zh-Hans`、`zh-Hant`、`ko`、`es`、`fr`、`de`、`pt-BR`。内置操作控件和验证／状态消息遵循表单语言。已有标签、选项、标题、自定义消息和邮件内容不会自动翻译，请自行以目标语言制作。

Project JSON 使用[生成的 Schema](../src/schema.json)及有序依赖规则验证。如果修改 [schema.mjs](../src/schema.mjs)，请一并重新生成 JSON。规则只能引用在前面的回答。运算符包括完全相等、不等、数值大于／小于及包含子串。条件使用 all/any 组合。计算支持整数源值、乘数和偏移量。各步骤内的字段按顺序排列。Grid 和 Flex 使用 12 栏宽，在可用宽度 768px 和 480px 应用平板及手机覆盖样式。编辑器可以强制切换至平板预览。

文字验证预设包括数字、ASCII 字母、半角字母数字、日语片假名及七位数字。本地地址字典每行允许七位数字键、一个空格和公开地址。默认字典为空，仅使用已获许可的数据。假名读音由用户手动输入。重复组最多十个文本输入。文件和签名字段共用五个附件的限制。签名只是图片，不代表身份或法律效力。

较旧的 v1 文件可以省略新增主题键。标题使用 `titleFont`、`titleWeight` 和 `titleColor`。提交按钮支持 `buttonAlign`（stretch、left、center 或 right）、`buttonRadius`、`buttonHeight`（最小高度）、`buttonSize`、`buttonText`（十六进制前景色）和 `gradientAngle`（度）。按钮文案是根级 `button` 字符串。字段设备样式还支持 `font`、`labelSize`、`labelWeight`、`labelColor`、`inset`（输入框垂直内边距）和 `lineWidth`。尺寸使用 CSS 像素。复制样式会替换目标设备的覆盖设置（不含 12 栏宽），其他设备覆盖不受影响。

样式支持字体预设、颜色、间距、边框、圆角、阴影、标题装饰、徽标及按钮渐变。允许的根级声明包括 line-height、letter-spacing、word-spacing、font-weight、text-transform、border-style、text-decoration、font-style、background-color 和 --pf-* 变量。示例：`--pf-gap: 24px; --pf-focus: #1d4ed8;`。拒绝任意选择器、脚本、SVG 和原始 HTML 导入。文本字段每行接受一个属性，例如 `autocomplete=given-name`。在具有基于 data 属性的脚本的网站中嵌入时，仅使用已验证的设计。

## 模板文件

[个人模板](TEMPLATES.zh-Hans.md)使用普通 v1 Project。导入窗口也限制文件为 6,000,000 字节。如果带缩进的 JSON 会使已验证项目超过限制，`projectJSON(project)` 会退回紧凑 JSON。每个快照在独立浏览器存储键下保存已验证项目、行业键和用途编号。JSON 备份仅包含项目。可视化演示不会读取此模板库。可下载的 [AI 制作说明](TEMPLATE-AGENT.zh-Hans.md)从静态文档、公开示例及 Schema 在构建时生成。

可选的 theme.presentation 支持 stack（默认）、side（配置宽度允许时，从 680px 起封面与字段并排）、band、ruled、panorama、spotlight、round、folio、jacket、archway。可选的 eyebrow 为最多 80 个字符的纯文本。整数 theme.coverX、theme.coverY 指定 0–100% 的封面位置。数据 URI 封面保留在可编辑 JSON 内，部署 ZIP 中导出为相对路径 cover.webp、cover.png 或 cover.jpeg。徽标和图片字段也采用相对路径。相同图片 URL 在 ZIP 内共享单个文件。导入器检查 base64 解码和基础容器标记，不会完整解码图片或清除嵌入元数据。明朝体和哥特体使用本地系统字体。请在目标设备上检查后备字体和换行。

## 恢复与重复嵌入

编辑器在保存前检查其他标签页是否已经修改了保存项目。如果存储失败或保存内容不一致，编辑器保留内存中的设计、提供 JSON 备份并请求浏览器离开页面警告。浏览器警告为尽力提供的措施。并发写入并非原子操作，关闭标签页前请保存文件。

可选草稿按项目键、接收端、页面路径和嵌入索引划分作用域。脚本按照文档顺序统计具有相同脚本 URL 的副本。为恢复草稿，请保持顺序稳定。直接调用 `render` 时可传入从零开始的实例编号。草稿不包括重复组、文件、签名或隐藏回答。本版本更改了草稿键，旧草稿不会迁移。

## 回答接收流程

- 同源 GET 请求 submit.php 会返回一个有效期一小时的会话令牌和公开挑战密钥。POST 使用以 ID 命名的 multipart 字段、令牌、蜜罐及可选挑战。重复组使用数组，签名使用 base64 PNG 数据 URL。PHP 成功响应返回 ok 为 true 的 JSON。
- 客户端在同一文档内将同一接收端的初始请求排队，在 55 分钟后刷新未使用的令牌，并在 POST 前等待验证。会话被拒绝后可在访问者下一次送出时请求新令牌。超时或确认响应丢失不会触发第二次 POST。重试前请收件方检查是否已受理。外部 API 必须自行实现去重保护。
- 隐藏／禁用字段不发送。PHP 重新计算。被隐藏的源字段会隐藏后续依赖链。空的选填数字使选填计算保持为空，必填计算需要源字段值。积与和都必须在 JavaScript 安全整数范围内。时间采用 Asia/Tokyo（含开始、不含结束）。锁定的回答计数器按安装文件夹工作。每 IP 限制在令牌检查后每十分钟最多尝试 POST 十二次。
- CSV 以字段 ID 为键。SQLite/MySQL 保存回执 ID、时间和 JSON。私人附件名称由回执及字段 ID 组合，切勿直接公开提供。管理员路由比较单个字段 ID 和完全匹配的一个答案；Reply-To 使用第一个已提供的邮件地址。邮件变量为 `{{answers}}` 或实际 ID 的 `{{fieldId}}`。自动回复具有转义的 HTML 标题、正文、页脚、配色及文本替代内容。
- 可选 HTTPS Webhook 接收包含回执及回答的 JSON。二进制附件保留在本地。静态 API 版改为发送包含蜜罐控件的原始 multipart 数据，信任判断由 API 自行处理。成功响应必须使用 HTTP 2xx，不得重定向。
- 默认 PHP 接收端要求同源文件夹。跨来源 iframe Cookie 可能被阻止。namespace 模式限定输出样式作用域，宿主 CSS 仍可能影响 light DOM。Shadow DOM 隔离本地样式但允许可继承属性。Inherit 使用宿主文字样式。PHP include 通过 DOCUMENT_ROOT 解析。请将 script/iframe 代码放在 body 中所需位置，不要放在 head 或嵌套于其他表单中。
