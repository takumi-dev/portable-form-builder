import Ajv from "ajv";
import schema from "./schema.json" with { type: "json" };
import type { FormLocale } from "./runtime-locales.ts";
export type { FormLocale } from "./runtime-locales.ts";
export type Device = "desktop" | "tablet" | "mobile";
export type Style = {
  font?: string;
  labelSize?: number;
  labelWeight?: number;
  labelColor?: string;
  lineWidth?: number;
  inset?: number;
  width?: number;
  size?: number;
  space?: number;
  radius?: number;
  color?: string;
  bg?: string;
  border?: string;
  align?: string;
  shadow?: number;
  hover?: string;
  focus?: string;
  error?: string;
  disabled?: string;
};
export type Field = {
  id: string;
  type: string;
  label: string;
  hint: string;
  desktop: Style;
  tablet?: Style;
  mobile?: Style;
  required?: boolean;
  disabled?: boolean;
  options?: string[];
  min?: number;
  max?: number;
  validation?: string;
  attrs?: string;
  image?: string;
  match?: string;
  conditions?: { id: string; op: string; value: string }[];
  source?: string;
  factor?: number;
  add?: number;
};
export type Screen = { title: string; body: string; color: string; bg: string };
export type Project = {
  version: 1;
  eyebrow?: string;
  name: string;
  title: string;
  intro: string;
  button: string;
  lang: FormLocale;
  fields: Field[];
  theme: typeof theme;
  confirm: boolean;
  draft: boolean;
  review: Screen;
  success: Screen;
  error: Screen;
  mail: string;
  reply: string;
  replyDesign: Screen;
  subject: string;
  limit: number;
  start: string;
  end: string;
  addresses: string;
};
// Optional controls keep designs saved before these additions valid.
type Typography = {
  coverX?: number;
  coverY?: number;
  presentation?:
    | "stack"
    | "side"
    | "band"
    | "ruled"
    | "panorama"
    | "spotlight"
    | "round"
    | "folio"
    | "archway"
    | "jacket";
  titleFont?: string;
  titleWeight?: number;
  titleColor?: string;
  buttonRadius?: number;
  buttonSize?: number;
  buttonHeight?: number;
  buttonText?: string;
  buttonAlign?: "stretch" | "left" | "center" | "right";
  gradientAngle?: number;
};
const defaults = {
  accent: "#1144ff",
  ink: "#101116",
  bg: "#ffffff",
  field: "#ffffff",
  line: "#ccd1dc",
  focus: "#285bff",
  end: "#00aaff",
  gradient: false,
  radius: 12,
  padding: 30,
  gap: 19,
  weight: 1,
  size: 42,
  width: 610,
  font: "System",
  input: "Outlined",
  layout: "Grid",
  align: "left",
  shadow: 22,
  border: 0,
  art: "waves",
  image: "hills",
  logo: "",
  css: "",
  hover: "#1539ca",
  error: "#bd2d34",
  disabled: "#e9ecf1",
};
export const theme: typeof defaults & Typography = defaults;
export const types: Record<string, string> = {
  text: "Text",
  email: "Email",
  tel: "Phone",
  select: "Select",
  textarea: "Paragraph",
  number: "Number",
  checkbox: "Checkbox",
  date: "Date",
  radio: "Radio",
  switch: "Switch",
  file: "File upload",
  image: "Image",
  rating: "Rating",
  section: "Section",
  time: "Time",
  url: "Website",
  signature: "Signature",
  repeat: "Repeat",
  postal: "Postal code",
  address: "Address",
  kana: "Furigana",
  calc: "Calculation",
  step: "Page break",
  divider: "Divider",
  range: "Slider",
  note: "Note",
};
export const layout = ["step", "divider", "section", "note", "image"];
export function field(
  type: string,
  label = types[type],
  hint = "",
  width = 12,
): Field {
  return {
    id: "f" + crypto.randomUUID().replaceAll("-", "").slice(0, 12),
    type,
    label,
    hint,
    desktop: { width },
    ...(["select", "radio"].includes(type)
      ? { options: ["Option A", "Option B"] }
      : {}),
    ...(type === "rating" ? { options: ["1", "2", "3", "4", "5"] } : {}),
    ...(type === "range" ? { min: 0, max: 100 } : {}),
  };
}
const check = new Ajv({ strict: false }).compile(schema);
// Reject a broken data URL during import, before it reaches the editor,
// local storage or an exported asset. These are container checks, not decoding.
function validateImage(url?: string) {
  if (!url || url === "hills") return;
  const [prefix, encoded] = url.split(",");
  let data = "";
  try {
    data = atob(encoded);
  } catch {
    throw Error("Invalid image encoding / 画像データを読み込めません");
  }
  const valid =
    prefix === "data:image/webp;base64"
      ? data.startsWith("RIFF") &&
        data.slice(8, 15) === "WEBPVP8" &&
        [4, 5, 6, 7].reduce(
          (n, i) => n + data.charCodeAt(i) * 256 ** (i - 4),
          0,
        ) +
          8 ===
          data.length
      : prefix === "data:image/png;base64"
        ? data.startsWith("\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR") &&
          data.slice(-8, -4) === "IEND"
        : data.startsWith("\xff\xd8\xff") && data.endsWith("\xff\xd9");
  if (!valid)
    throw Error("Check the image format / 画像の形式を確認してください");
}

const limit = 6000000;
const byteLength = (s: string) => new TextEncoder().encode(s).byteLength;
export function projectJSON(p: Project) {
  const pretty = JSON.stringify(p, null, 2);
  return byteLength(pretty) <= limit ? pretty : JSON.stringify(p);
}

export function parse(input: string): Project {
  if (
    input.length > limit ||
    (input.length > limit / 3 && byteLength(input) > limit)
  )
    throw Error("Project too large (6 MB maximum)");
  const p = JSON.parse(input) as Project;
  if (!check(p))
    throw Error(
      "Invalid project " +
        check.errors?.[0].instancePath +
        " " +
        check.errors?.[0].message,
    );
  for (const image of new Set([
    p.theme.image,
    p.theme.logo,
    ...p.fields.map((f) => f.image),
  ]))
    validateImage(image);
  const seen = new Map<string, Field>();
  for (const f of p.fields) {
    if (
      seen.has(f.id) ||
      (f.min !== undefined && f.max !== undefined && f.max < f.min)
    )
      throw Error("Check ID or range: " + f.label);
    if (f.validation && !["text", "address", "tel"].includes(f.type))
      throw Error("Validation requires a text field");
    if (
      f.type === "calc" &&
      !["number", "range", "calc"].includes(
        seen.get(f.source || "")?.type || "",
      )
    )
      throw Error("Calculation needs an earlier number");
    if (
      f.conditions?.some(
        (c) =>
          !seen.has(c.id) ||
          [...layout, "file", "signature", "repeat"].includes(
            seen.get(c.id)!.type,
          ),
      )
    )
      throw Error("Conditions must refer to an earlier answer");
    if (
      ["radio", "select", "rating"].includes(f.type) &&
      (!f.options?.length ||
        f.options.some((s) => !s.trim() || /[\r\n\0]/.test(s)) ||
        new Set(f.options).size !== f.options.length)
    )
      throw Error("Check choices: " + f.label);
    if (
      f.attrs &&
      !f.attrs
        .split("\n")
        .every((s) =>
          /^(?:data-(?!key=|act=|upload=|step=)[a-z0-9-]+|aria-label|autocomplete|inputmode|title)=[^\r\n]*$/.test(
            s,
          ),
        )
    )
      throw Error("Use data-*, aria-label, title, autocomplete or inputmode");
    seen.set(f.id, f);
  }
  if (
    !p.fields.some((f) => !f.disabled && !layout.includes(f.type)) ||
    p.fields[0].type === "step" ||
    p.fields.at(-1)?.type === "step" ||
    p.fields.some(
      (f, i) => f.type === "step" && p.fields[i - 1]?.type === "step",
    )
  )
    throw Error("Each step needs content");
  if (p.subject.match(/[\r\n]/)) throw Error("Use one line for email subject");
  if (
    p.addresses &&
    p.addresses.split("\n").some((line) => line && !/^[0-9]{7} .+/.test(line))
  )
    throw Error("Use 7 digits, a space and an address");
  if (p.start && p.end && p.start >= p.end) throw Error("Check opening hours");
  for (const rule of p.theme.css.split(";").filter((x) => x.trim()))
    if (
      !/^\s*(?:--pf-[a-z-]+|letter-spacing|line-height|word-spacing|font-weight|text-transform|border-style|text-decoration|font-style|background-color)\s*:\s*[-#a-z0-9.% ]{1,70}$/i.test(
        rule,
      )
    )
      throw Error("Use permitted CSS declarations only");
  return p;
}
