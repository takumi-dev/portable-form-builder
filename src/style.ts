import { runtimeText } from "./runtime-locales.ts";
import type { Project, Style } from "./model.ts";
export const fonts: Record<string, string> = {
  System: '-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif',
  Mincho: '"Hiragino Mincho ProN","Yu Mincho","YuMincho","Noto Serif JP",serif',
  Gothic:
    '"Hiragino Kaku Gothic ProN","Yu Gothic","Meiryo","Noto Sans JP",sans-serif',
  Georgia: "Georgia,serif",
  Helvetica: "Helvetica,Arial,sans-serif",
  Courier: '"Courier New",monospace',
  Palatino: "Palatino,Georgia,serif",
  Verdana: "Verdana,sans-serif",
};
export function styles(
  p: Project,
  key: string,
  hills: string,
  inherit = false,
  device?: string,
) {
  const t = p.theme,
    a = t.accent,
    b = t.bg,
    r = t.radius,
    c = t.ink;
  const art: Record<string, string> = {
    asanoha: `repeating-conic-gradient(from 30deg at 50% 50%,transparent 0 58deg,#fff9 59deg 60deg) 0 0/56px 32px, repeating-linear-gradient(60deg,transparent 0 26px,#fff6 27px 28px),linear-gradient(120deg,${a},${a}aa)`,
    seigaiha: `repeating-radial-gradient(circle at 50% 100%,${a} 0 4px,#fff9 5px 6px,${a} 7px 10px) 0 0/54px 27px,${a}`,
    petals: `radial-gradient(ellipse 38% 110% at 90% 115%,${a}65 45%,transparent 46%),radial-gradient(ellipse 22% 170% at 72% -12%,${a}47 47%,transparent 48%),radial-gradient(ellipse 34% 180% at 22% 108%,${a}29 43%,transparent 44%),linear-gradient(112deg,#ffefe6,${a}16)`,
    grove: `linear-gradient(150deg,transparent 61%,${a} 61.3%),linear-gradient(28deg,${a}cd 35%,transparent 35.4%),radial-gradient(circle at 62% 32%,#fcd392 0 23px,transparent 24px),linear-gradient(167deg,#edf1df 48%,${a}73 48.3%)`,
    scallop: `radial-gradient(circle at 50% 0,${a} 0 19px,transparent 20px) 0 0/40px 40px repeat-x,radial-gradient(circle at 50% 0,${a}40 0 19px,transparent 20px) 20px 10px/40px 40px repeat-x`,
    blueprint: `linear-gradient(#fff2 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,#fff2 1px,transparent 1px) 0 0/18px 18px,repeating-linear-gradient(130deg,transparent 0 65px,#fff4 66px 67px),${a}`,
    confetti: `radial-gradient(ellipse at 40% 50%,${a} 0 6%,transparent 7%) 0 10px/77px 55px,radial-gradient(circle,#ee985c 0 5px,transparent 6px) 5px 0/95px 65px,radial-gradient(circle,#6bb69a 0 6px,transparent 7px) 0 -10px/49px 50px,#fff6df`,
    none: "none",
    waves: "linear-gradient(140deg," + a + ",#dceaff)",
    arch:
      "radial-gradient(ellipse 20% 120% at 50% 130%," +
      a +
      " 98%,transparent 100%),repeating-radial-gradient(ellipse 27% 155% at 50% 140%,transparent 0 9px," +
      a +
      " 10px 11px)",
    grid:
      "linear-gradient(90deg," +
      a +
      "18 1px,transparent 1px) 0 0/22px 22px,linear-gradient(" +
      a +
      "18 1px,transparent 1px) 0 0/22px 22px,linear-gradient(45deg," +
      a +
      "40,transparent)",
    stripes:
      "repeating-linear-gradient(120deg," +
      a +
      " 0 17px,transparent 17px 30px)",
    orbit:
      "repeating-radial-gradient(ellipse 36% 120% at 78% 92%,transparent 0 12px," +
      a +
      "99 13px 14px)," +
      a +
      "16",
    dots:
      "radial-gradient(circle," +
      a +
      " 3px,transparent 4px) 0 0/18px 18px," +
      a +
      "17",
    split:
      "linear-gradient(116deg," +
      a +
      " 38%,transparent 38% 40%," +
      a +
      "55 40% 70%," +
      a +
      "20 70%)",
    ribbon: a,
    sun:
      "radial-gradient(circle at 50% 85%,#eda85e 0 34px, transparent 35px),linear-gradient(180deg," +
      a +
      "10," +
      a +
      "55)",
    frame: "none",
  };
  const heights: Record<string, number> = {
    scallop: 34,
    asanoha: 64,
    seigaiha: 81,
    blueprint: 74,
    confetti: 75,
    grove: 126,
    petals: 114,
    stripes: 34,
    ribbon: 9,
    arch: 110,
    split: 54,
  };
  const cover = t.image
    ? 'url("' +
      (t.image === "hills" ? hills : t.image) +
      '") ' +
      (t.coverX ?? 50) +
      "% " +
      (t.coverY ?? 50) +
      "%/cover no-repeat"
    : art[t.art];
  const rules: string[] = [];
  function rule(sel: string, body: string) {
    rules.push(
      sel
        .split(",")
        .map((x) => "." + key + x)
        .join(",") +
        "{" +
        body +
        "}",
    );
  }
  rule(
    "",
    `display:block;container-type:inline-size;width:100%;min-width:0;color:${c};font:${inherit ? "inherit" : "15px/1.45 " + fonts[t.font]};text-align:left;--pf-accent:${a};--pf-focus:${t.focus};--pf-error:${t.error};--pf-disabled:${t.disabled};--pf-gap:${t.gap}px;--pf-line:${t.line};--pf-fill:${t.field};--pf-radius:${Math.round(r * 0.6)}px;--pf-hover:${t.hover};${t.css}`,
  );
  rule(
    " *, *::before, *::after",
    "box-sizing:border-box;min-width:0;overflow-wrap:anywhere",
  );
  rule(" [hidden]", "display:none!important");
  rule(
    " .pf-card",
    `position:relative;overflow:hidden;isolation:isolate;background:${b};margin:auto;padding:0;border:${t.border}px solid ${a};border-radius:${r}px;box-shadow:0 ${t.shadow / 3}px ${t.shadow}px #102453${t.shadow ? "18" : "00"};max-width:${t.width}px;${t.art === "frame" ? "outline:1px solid " + a + ";outline-offset:-10px" : ""}`,
  );
  rule(
    " .pf-cover",
    `height:${t.image ? "min(26cqw," + t.width * 0.26 + "px)" : (heights[t.art] ?? 90) + "px"};background:${cover}`,
  );
  rule(" .pf-inner", `--pad:min(${t.padding}px,6cqw);padding:${t.padding}px`);
  rule(" .pf-heading", `text-align:${t.align};margin-bottom:${t.gap + 5}px`);
  rule(
    " .pf-title",
    `font-family:${t.titleFont ? fonts[t.titleFont] : inherit ? "inherit" : fonts[t.font]};font-weight:${t.titleWeight ?? 750};font-size:${t.size}px;line-height:1.1;margin:0;letter-spacing:-.042em;color:${t.titleColor ?? "inherit"};white-space:pre-line;`,
  );
  rule(
    " .pf-sub",
    "font-size:1.25em;line-height:1.4;margin:5px 0 0;opacity:.74;white-space:pre-line",
  );
  rule(
    " .pf-grid",
    `display:${t.layout.toLowerCase()};grid-template-columns:repeat(12,minmax(0,1fr));--pf-column-gap:min(var(--pf-gap),calc(100% / 12));gap:var(--pf-gap);column-gap:var(--pf-column-gap);flex-wrap:wrap;align-items:start`,
  );
  rule(
    " .pf-item",
    "display:block;position:relative;--span:12;grid-column:span var(--span);flex:0 0 calc((100% + var(--pf-column-gap)) * var(--span) / 12 - var(--pf-column-gap));margin:0",
  );
  rule(
    " .pf-label",
    "display:block;color:var(--pf-label-color,inherit);font-size:var(--pf-label-size,.93em);line-height:1.3;font-weight:var(--pf-label-weight,600);margin:0 0 7px",
  );
  rule(
    " .pf-input",
    `font:inherit;line-height:1.4;display:block;width:100%;height:auto;min-height:40px;color:inherit;background:var(--pf-fill);border:var(--pf-weight,${t.weight}px) solid var(--pf-line);border-radius:var(--pf-radius);padding:var(--pf-inset,9px) 13px;margin:0;outline-offset:2px;accent-color:var(--pf-accent);${t.input === "Underlined" ? "padding-left:0;border-radius:0;border-width:0 0 var(--pf-weight," + t.weight + "px);background:transparent" : t.input === "Filled" ? "border-color:transparent;background:color-mix(in srgb,var(--pf-fill) 94%,currentColor)" : ""}`,
  );
  rule(" .pf-input::placeholder", "color:inherit;opacity:.56");
  rule(" .pf-input:hover", "border-color:var(--pf-hover)");
  rule(
    " .pf-input:focus",
    "outline:2px solid var(--pf-focus);border-color:transparent",
  );
  rule(
    " .pf-input:user-invalid",
    "border-color:var(--pf-error);outline-color:var(--pf-error)",
  );
  rule(" .pf-input:disabled", "background:var(--pf-disabled);color:#555");
  rule(" textarea.pf-input", "resize:vertical;min-height:96px");
  rule(" select option", "background:" + b + ";color:" + c);
  rule(
    " .pf-btn",
    `cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;width:${!t.buttonAlign || t.buttonAlign === "stretch" ? "100%" : "auto"};max-width:100%;font:inherit;font-size:${t.buttonSize ? t.buttonSize + "px" : "inherit"};font-weight:600;background:${t.gradient ? "linear-gradient(" + (t.gradientAngle ?? 110) + "deg,var(--pf-accent)," + t.end + ")" : "var(--pf-accent)"};border:none;border-radius:${t.buttonRadius === undefined ? "var(--pf-radius)" : t.buttonRadius + "px"};color:${t.buttonText ?? "white"};padding:${t.buttonHeight ? "6px 20px" : "12px 15px"};margin:0;min-height:${t.buttonHeight ?? 46}px`,
  );
  rule(" .pf-btn:hover", "background:var(--pf-hover);filter:brightness(.94)");
  rule(" .pf-btn:disabled", "opacity:.58;cursor:wait");
  rule(
    " .pf-actions",
    "display:flex;gap:10px;margin-top:var(--pf-gap);justify-content:" +
      (t.buttonAlign === "right"
        ? "flex-end"
        : t.buttonAlign === "center"
          ? "center"
          : "flex-start"),
  );
  rule(
    " .pf-alt",
    "font:inherit;background:transparent;color:inherit;border:1px solid var(--pf-line);border-radius:var(--pf-radius);padding:7px 13px;cursor:pointer",
  );
  rule(
    " .pf-options",
    "display:flex;flex-wrap:wrap;gap:10px;align-items:center",
  );
  rule(
    " .pf-choice",
    "display:inline-flex;align-items:center;gap:8px;cursor:pointer;font:inherit;margin:0;min-height:32px",
  );
  rule(
    " .pf-choice input",
    "width:18px;height:18px;margin:0;accent-color:var(--pf-accent)",
  );
  rule(
    " .pf-choice input[role=switch]",
    "appearance:none;width:38px;height:22px;padding:3px;border:0;background:#939aa5;border-radius:20px",
  );
  rule(
    " .pf-choice input[role=switch]::before",
    'content:"";display:block;width:16px;height:16px;background:white;border-radius:50%',
  );
  rule(
    " .pf-choice input[role=switch]:checked",
    "background:var(--pf-accent);padding-left:19px",
  );
  rule(
    " .pf-image",
    "display:block;width:100%;height:auto;border-radius:var(--pf-radius)",
  );
  rule(" .pf-logo", "max-width:130px;max-height:70px;margin-bottom:12px");
  rule(" .pf-section", "font-size:1.42em;font-weight:600");
  rule(
    " .pf-canvas",
    "display:block;width:100%;height:130px;background:white;touch-action:none;border:1px solid var(--pf-line)",
  );
  rule(" .pf-status", "white-space:pre-wrap;color:var(--pf-error)");
  rule(
    " .pf-panel",
    "white-space:pre-line;border-radius:var(--pf-radius);padding:16px",
  );
  rule(
    " .pf-feedback",
    "margin-top:6px;color:var(--pf-error);font-size:.93em;line-height:1.5",
  );
  rule(
    " [aria-invalid=true]",
    "outline:2px solid var(--pf-error);outline-offset:2px",
  );
  rule(
    " .pf-review",
    "display:grid;gap:0;margin:16px 0 0;padding:0;white-space:pre-wrap;text-align:left",
  );
  rule(
    " .pf-review dt",
    "margin:0;border-top:1px solid currentColor;padding:10px 0 3px;font-weight:600;font-size:.87em",
  );
  rule(" .pf-review dd", "margin:0;padding:0 0 10px;line-height:1.55");
  rule(" .pf-trap", "position:absolute;left:-10000px;width:1px;height:1px");
  rule(
    " .pf-progress",
    "height:5px;display:block;accent-color:var(--pf-accent);width:100%;margin:0 0 15px",
  );
  rule(" .pf-repeat", "display:flex;gap:6px;margin-bottom:6px");
  if (["ja", "zh-Hans", "zh-Hant", "ko"].includes(p.lang)) {
    rule(
      " .pf-title",
      "line-height:1.44;letter-spacing:.015em;line-break:strict",
    );
    rule(" .pf-sub", "font-size:1em;line-height:1.8;margin-top:10px");
  }
  if (p.lang !== "en") {
    rule(
      " .pf-label[data-required]::after",
      "content:" +
        JSON.stringify(runtimeText(p.lang, "Required", "必須")) +
        ';display:inline-block;font:600 10px/1.6 sans-serif;letter-spacing:.03em;vertical-align:2px;padding:0 5px;margin-left:7px;border-radius:3px;color:#a3222f;background:#ffeded',
    );
  }
  rule(
    " .pf-eyebrow",
    "font:600 11px/1.55 -apple-system,BlinkMacSystemFont,Arial,sans-serif;letter-spacing:.21em;text-transform:uppercase;margin-bottom:13px;color:inherit",
  );
  rule(" .pf-eyebrow:empty", "display:none");
  rule(
    " .pf-eyebrow::after",
    'content:"";display:inline-block;width:34px;height:1px;vertical-align:middle;background:currentColor;opacity:.6;margin-left:15px',
  );
  const hasCover = t.image || !["none", "frame"].includes(t.art);
  const photo = !!t.image && t.image !== "hills";
  const composition = t.presentation;
  if (!hasCover) rule(" .pf-cover", "display:none");
  if (photo) {
    rule(" .pf-inner", "padding:var(--pad)");
    rule(
      " .pf-card",
      "--pf-radius:" + Math.min(10, Math.round(r * 0.6)) + "px",
    );
    rule(
      " .pf-label",
      "font-weight:600;line-height:1.55;letter-spacing:.02em;margin-bottom:6px",
    );
    rule(
      " .pf-sub",
      "opacity:.86;line-height:1.8;font-size:14px;letter-spacing:.025em",
    );
    rule(" .pf-title", "text-wrap:balance;line-height:1.36");
    rule(
      " .pf-btn",
      "position:relative;font-weight:600;letter-spacing:.045em;padding-inline:32px;transition:filter .18s",
    );
    rule(" .pf-choice", "line-height:1.55");
    rule(" .pf-options", "gap:6px 18px");
    rule(" .pf-choice input", "width:16px;height:16px;flex-shrink:0");
    rule(" .pf-input", "min-height:44px");
    rule(" textarea.pf-input", "min-height:84px");
    if (t.input === "Underlined") {
      rule(
        " textarea.pf-input",
        "padding:12px;border:var(--pf-weight,1px) solid var(--pf-line);border-radius:4px",
      );
    }
    if (p.lang !== "en") {
      rule(
        " .pf-label[data-required]::after",
        "font:600 10px/1.5 sans-serif;vertical-align:1px;letter-spacing:.04em;color:inherit;background:none;opacity:.8;padding:0 3px;border:1px solid currentColor",
      );
    }
  }
  if (t.presentation === "band") {
    rule(
      " .pf-heading",
      `border-left:5px solid ${a};padding:14px 18px;background:${a}0e`,
    );
  } else if (t.presentation === "ruled") {
    rule(" .pf-heading", `padding-bottom:18px;border-bottom:2px solid ${a}`);
    rule(" .pf-item", `padding:8px 0 15px;border-bottom:1px solid ${a}38`);
    rule(" .pf-section", `background:${a}10;padding:7px 12px;font-size:1.05em`);
  } else if (hasCover && composition === "side") {
    if (photo) {
      rule(
        " .pf-card",
        `background:radial-gradient(ellipse 160px 170px at 102% -6%,${a}15 99%,transparent) ${b}`,
      );
      rule(" .pf-cover", "height:clamp(160px,50cqw,280px)");
    }
    if (t.width >= 680) {
      rules.push("@container(min-width:680px){");
      rule(
        " .pf-card",
        "display:grid;grid-template-columns:" +
          (photo ? "39%" : "32%") +
          " minmax(0,1fr)",
      );
      rule(" .pf-cover", "height:auto;align-self:stretch;min-height:260px");
      rules.push("}");
    }
  } else if (hasCover && composition === "panorama") {
    rule(
      " .pf-cover",
      "height:clamp(158px,36cqw," + Math.round(t.width * 0.38) + "px)",
    );
    rule(
      " .pf-heading",
      `border-bottom:1px solid ${t.line}88;padding-bottom:22px`,
    );
  } else if (hasCover && composition === "spotlight") {
    rule(
      " .pf-heading",
      `position:relative;isolation:isolate;display:grid;align-items:end;min-height:clamp(220px,34cqw,300px);margin:calc(-1 * var(--pad)) calc(-1 * var(--pad)) var(--pad);padding:var(--pad);color:white;background:#111`,
    );
    rule(" .pf-cover", "position:absolute;inset:0;height:100%;z-index:-1");
    rule(
      " .pf-cover::after",
      'content:"";position:absolute;inset:0;background:linear-gradient(0deg,#060b12dc,transparent 95%),linear-gradient(90deg,#0b0d155e,transparent)',
    );
    rule(" .pf-copy", "text-shadow:0 1px 7px #0006");
    rule(" .pf-sub", "opacity:1");
  } else if (hasCover && composition === "archway") {
    rule(
      " .pf-cover",
      "width:min(154px,38cqw);height:auto;aspect-ratio:1/1.12;border-radius:50% 50% 3px 3px;margin:0 auto 24px;outline:1px solid " +
        a +
        "66;outline-offset:5px",
    );
    rule(" .pf-heading", "padding-top:7px");
    rule(
      " .pf-eyebrow::before",
      'content:"";display:inline-block;vertical-align:middle;width:34px;height:1px;background:currentColor;opacity:.6;margin-right:15px',
    );
  } else if (
    hasCover &&
    ["round", "folio", "jacket"].includes(composition ?? "")
  ) {
    const round = composition === "round",
      jacket = composition === "jacket";
    rule(
      " .pf-heading",
      "display:grid;align-items:center;grid-template-columns:" +
        (jacket ? "34% auto" : "auto 34%") +
        ";gap:min(4cqw,30px)",
    );
    rule(
      " .pf-cover",
      "width:100%;height:auto;aspect-ratio:1;" +
        (jacket ? "" : "grid-column:2;grid-row:1;"),
    );
    if (round) {
      rule(
        " .pf-heading",
        `background:radial-gradient(ellipse at 90% 120%,${a}16 45%,transparent 45.3%),linear-gradient(124deg,${a}17,${a}09);padding:var(--pad);margin:calc(-1 * var(--pad)) calc(-1 * var(--pad)) var(--pad)`,
      );
      rule(" .pf-cover", "border-radius:50%;box-shadow:0 0 0 6px " + b + "99");
    } else if (jacket) {
      rule(
        " .pf-heading",
        `margin:calc(-1 * var(--pad)) calc(-1 * var(--pad)) var(--pad);background:${a}0d;border-bottom:1px solid ${a}42`,
      );
      rule(" .pf-cover", "height:100%;min-height:185px;aspect-ratio:auto");
      rule(" .pf-copy", "padding:var(--pad) var(--pad) var(--pad) 0");
    } else {
      rule(
        " .pf-heading",
        "padding-bottom:var(--pad);border-bottom:1px solid " + t.line + "88",
      );
      rule(" .pf-cover", `border-radius:${r}px`);
    }
    rules.push("@container(max-width:510px){");
    rule(" .pf-heading", "grid-template-columns:1fr;gap:18px");
    rule(
      " .pf-cover",
      "grid-column:1;grid-row:1;margin:auto;width:min(42cqw,160px);height:auto;min-height:0;aspect-ratio:1",
    );
    if (jacket) {
      rule(" .pf-heading", "padding:var(--pad)");
      rule(" .pf-copy", "padding:0");
    }
    rules.push("}");
  }
  const apply = (id: string, s: Style = {}) => {
    const props = {
      labelSize: "--pf-label-size",
      labelWeight: "--pf-label-weight",
      labelColor: "--pf-label-color",
      lineWidth: "--pf-weight",
      inset: "--pf-inset",
      width: "--span",
      space: "padding",
      size: "font-size",
      align: "text-align",
      color: "color",
      bg: "--pf-fill",
      border: "--pf-line",
      radius: "--pf-radius",
      hover: "--pf-hover",
      focus: "--pf-focus",
      error: "--pf-error",
      disabled: "--pf-disabled",
    };
    rule(
      " ." + id,
      Object.entries(s)
        .map(([k, v]) =>
          k === "font"
            ? "font-family:" + fonts[v as string]
            : k === "shadow"
              ? "filter:drop-shadow(0 2px " + v + "px #15254025)"
              : props[k as keyof typeof props] +
                ":" +
                v +
                (typeof v === "number" && k !== "width" && k !== "labelWeight"
                  ? "px"
                  : ""),
        )
        .join(";"),
    );
  };
  p.fields.forEach((f) => apply(f.id, f.desktop));
  rules.push(
    device === "desktop"
      ? "@media not all{"
      : device
        ? "@media all{"
        : "@container(max-width:768px){",
  );
  p.fields.forEach((f) => {
    if (f.tablet) apply(f.id, f.tablet);
  });
  rules.push(
    "}",
    device === "mobile" ? "@media all{" : "@container(max-width:480px){",
  );
  rule(" .pf-inner", "padding:min(6cqw," + t.padding + "px)");
  rule(" .pf-title", "font-size:min(10cqw," + t.size + "px)");
  rule(" .pf-item", "--span:12");
  rule(" .pf-input", "font-size:max(16px,1em)");
  p.fields.forEach((f) => {
    if (f.mobile) apply(f.id, f.mobile);
  });
  rules.push("}");
  // An embedded form can use its host page's outer layout without losing fields,
  // validation, confirmation screens, or the user's selected input styling.
  rule(".pf-embedded-fields", "font:inherit");
  rule(".pf-embedded-fields .pf-card", "display:block;width:100%;max-width:none;margin:0;padding:0;background:transparent;border:0;border-radius:0;box-shadow:none;outline:none;overflow:visible");
  rule(".pf-embedded-fields .pf-inner", "padding:0");
  rule(".pf-embedded-fields .pf-heading, .pf-embedded-fields .pf-cover", "display:none!important");
  return rules.join("\n");
}
