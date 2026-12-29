import type { Project } from "./model.ts";
import images from "./photo-data.mjs";
import catalog from "./photography.json" with { type: "json" };

type Theme = Project["theme"];
const direction: Record<string, Partial<Theme>> = {
  "hair-salon": {
    width: 938,
    padding: 39,
    radius: 7,
    bg: "#fff4ee",
    line: "#9a716b",
    ink: "#451e24",
    accent: "#671828",
    titleFont: "Mincho",
    font: "Gothic",
    size: 33,
    buttonRadius: 4,
    buttonHeight: 52,
    gap: 20,
    coverY: 42,
  },
  "spa-visit": {
    width: 910,
    bg: "#f6f5e9",
    ink: "#253426",
    line: "#819074",
    accent: "#354c31",
    coverY: 71,
  },
  "nail-studio": {
    bg: "#fff7f5",
    ink: "#553234",
    field: "#fff8f9",
    titleFont: "Mincho",
    accent: "#803451",
  },
  "kimono-dressing": {
    bg: "#fff9f0",
    ink: "#57272a",
    accent: "#91232b",
    radius: 0,
  },
  "celebration-cakes": {
    width: 690,
    bg: "#fff8f4",
    ink: "#671f2b",
    titleColor: "#952537",
    field: "#fffefd",
    line: "#bf7379",
    accent: "#ad2337",
    font: "Gothic",
    titleFont: "Mincho",
    titleWeight: 700,
    input: "Outlined",
    padding: 32,
    radius: 10,
    gap: 20,
    buttonRadius: 36,
  },
  "ryokan-stay": {
    width: 760,
    bg: "#fbf8ef",
    ink: "#1a3024",
    accent: "#213f2c",
    line: "#708574",
    font: "Mincho",
    size: 34,
    radius: 5,
    padding: 36,
    gap: 22,
    buttonRadius: 3,
    buttonHeight: 52,
  },
  "kaiseki-dining": {
    width: 730,
    bg: "#fdf8ee",
    ink: "#462d21",
    line: "#927453",
    accent: "#653318",
    input: "Underlined",
    border: 0,
    radius: 0,
  },
  "concert-tickets": {
    bg: "#11101e",
    field: "#171622",
    ink: "#f6f1ff",
    line: "#ad9fc2",
    accent: "#d4b5fa",
    buttonText: "#21102f",
    buttonRadius: 18,
    focus: "#d4b5fa",
    error: "#ffadb6",
    titleFont: "Mincho",
    titleWeight: 500,
    radius: 9,
  },
  "wedding-fair": {
    width: 700,
    bg: "#fffaf5",
    titleFont: "Mincho",
    ink: "#47342c",
    accent: "#814136",
    line: "#af9184",
  },
  "property-viewing": {
    bg: "#faf9f5",
    ink: "#30362b",
    titleFont: "Mincho",
    titleWeight: 600,
    accent: "#344635",
    width: 738,
  },
  "dental-visit": {
    bg: "#f8fffe",
    ink: "#183d40",
    accent: "#006665",
    line: "#81a6a4",
  },
  "pet-grooming": {
    bg: "#fff9ed",
    ink: "#502e22",
    accent: "#9e4121",
    buttonRadius: 32,
  },
  "yoga-practice": {
    bg: "#f6f5ee",
    ink: "#34453a",
    titleFont: "Mincho",
    titleWeight: 500,
    radius: 5,
    buttonRadius: 32,
  },
  "website-quote": {
    bg: "#f9f9f5",
    ink: "#151721",
    accent: "#1837b1",
    radius: 0,
    width: 738,
  },
  "brand-identity": {
    accent: "#a52b40",
    bg: "#f8f4ec",
    titleWeight: 800,
    width: 620,
  },
  "night-shift": {
    titleWeight: 700,
    size: 42,
    accent: "#6536cd",
    focus: "#cab0ff",
    error: "#ffbcca",
  },
  "coastal-inn": {
    width: 680,
    radius: 3,
    bg: "#fffdf9",
    ink: "#233441",
    accent: "#184968",
    buttonRadius: 2,
  },
  workshop: { width: 690, radius: 3, size: 43 },
};
export function artDirect(project: Project, caption: string): Project {
  const entry = (catalog as Record<string, string[]>)[project.name];
  if (!entry) return project;
  const [slug, composition] = entry;
  const image = images[slug];
  if (!image) throw new Error("Missing cover: " + slug);
  const form = project.theme;
  const dark = form.ink === "#f8fafc" || form.ink === "#ffffff";
  const theme: Theme = {
    ...form,
    presentation: composition as Theme["presentation"],
    image,
    art: "none",
    align:
      composition === "panorama" || composition === "archway"
        ? "center"
        : "left",
    shadow: Math.min(12, form.shadow),
    border: 0,
    buttonAlign: "stretch",
    buttonHeight: form.buttonHeight ?? 50,
    size: Math.min(form.size, project.lang === "ja" ? 32 : 44),
    gap: Math.max(17, form.gap),
    width: Math.min(760, Math.max(560, form.width)),
    ...(project.lang === "ja" && !dark
      ? { ink: "#20262b", line: "#8f969c" }
      : {}),
    ...(dark ? { error: "#ffbaba" } : {}),
    ...direction[slug],
  };
  theme.hover = theme.accent;
  if (!dark) theme.focus = theme.accent;
  return { ...project, eyebrow: caption, theme };
}
