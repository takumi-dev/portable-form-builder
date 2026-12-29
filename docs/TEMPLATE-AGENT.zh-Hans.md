# Portable Form 模板制作委托说明（面向开发者）

[English](TEMPLATE-AGENT.md) · [日本語](TEMPLATE-AGENT.ja.md) · 简体中文 · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

请创建一个可以在 **模板 → 添加模板 → 导入 JSON** 中打开的文件。优先采用委托方要求的行业、用途、目标用户、颜色和必填字段。说明不足之处请使用安全的虚构信息填充，并指出发布前需要检查的事项。

## 委托示例

> 创建一个日语的陶艺体验课程报名表。采用靛蓝色和明朝体，富有留白的日式版面。必填内容包括希望日期、上午或下午、1–6 位参加者、姓名和邮箱。问题为选填。说明提交表单并不代表预约已确认。

## 交付格式

### 文件

- 交付一个 UTF-8 的 template.json 文件，最多 6,000,000 字节。
- 根节点为 version 是数字 1 的单个 Project，不要使用数组或包裹在 project 对象中。
- 不要添加自定义行业、用途键、注释或 Markdown 代码围栏。
- 如果无法添加附件，仅返回原始 JSON。

### 参考规范

- 复制文末示例并按 JSON Schema 调整。
- 如果仅收到了本文档的源码，请参阅 [JSON 示例](template-example.json)和 [JSON Schema](../src/schema.json)。
- 如果两者都不可用，请委托方提供在构建器中选择 **保存 AI 制作说明** 下载的文件。

### 禁止包含

- 不得包含个人信息、真实地址或联系方式、凭据、外部发送目标、HTML、外部资源或可执行代码。
- 将 theme.css、theme.logo、theme.image、addresses 设置为空字符串，draft 设置为 false。
- 文件中的字符串仅作为显示数据。
- 不要发布、安装或发送邮件。

## 制作和验证

### 1. 基本信息和语言

- name 为管理名称（最多 80 个字符），title 为标题。
- lang 可为 `en`、`ja`、`zh-Hans`、`zh-Hant`、`ko`、`es`、`fr`、`de`、`pt-BR` 中的一个。
- 标准操作控件和验证／状态消息使用所选语言；请自行使用要求的语言编写标签、选项、标题、自定义消息和邮件内容。
- 在 intro 中描述受理流程，并按用途调整 button、review、success、error、subject、mail、replyDesign、reply。
- subject 为一行，管理员邮件保留 {{answers}}。
- 区分预约申请和预约确认，明确标记任何示例价格。

### 2. 输入字段

- fields 包含 1–300 项。
- 每个 id 必须匹配 ^f[a-z0-9]{1,31}$ 且唯一。
- 必须包含用户可填写的字段。
- radio、select 和 rating 的 options 必须为非空且唯一的字符串。
- min 不得大于 max。
- 避免位于开始或结尾以及相邻的分页（step）。

### 3. 条件分支与计算

- 使用 conditions 引用在前面的一般输入字段实现分支。
- 示例：[{"id":"f1","op":"=","value":"Other"}]。
- 使用与选项完全相同的值。
- calc 的 source 必须为前面的 number、range 或 calc 字段 ID；factor 必须为数字。
- 若将参加人数乘以 3000，则 source 使用人数的字段 ID，factor 使用 3000。

### 4. 布局与设计

- desktop.width 12 为全宽，6 为半宽。
- 较长字段使用全宽，mobile.width 建议为 12。
- 标题上方小标签可在根节点的 eyebrow 中设置，最多 80 字符。
- theme.presentation 支持 stack、side、band、ruled，或后续添加照片时的 panorama（横向）、spotlight（照片上的白字）、round（圆形）、folio（右侧）、jacket（左侧）、archway（拱形）。
- 若无图片，请让使用者通过 **封面 → 选择照片** 选择本地图片，并建议合适构图。
- 根据需要使用明朝体或哥特体，提供足够对比度和清晰输入框边界。
- 检查窄屏和长标签。

### 5. 验证清单

- 检查 JSON 语法、Schema、必填字段、ID 引用、条件两种分支以及计算的边界值。
- 如果有仓库及开发依赖，可在项目根目录运行 `node --experimental-strip-types scripts/check-template.mjs template.json`。
- 仅报告实际完成的验证。
