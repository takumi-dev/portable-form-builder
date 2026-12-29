import { render } from "./render.ts";
import type { Project } from "./model.ts";
declare const CONFIG: {
  project: Project;
  scope: string;
  api: string | null;
  mode: string;
  preview?: boolean;
};
const script = document.currentScript as HTMLScriptElement;
const { project, scope: key, mode, api } = CONFIG;
// Standalone sample mode uses the same embedded controls, but never opens a delivery channel.
const endpoint = CONFIG.preview === true ? "" : api || new URL("submit.php", script.src).href;
const external = CONFIG.preview !== true && !!api;
const displayMode = script.dataset.mode || mode;
const fieldsOnly = displayMode === "fields";
function applyPresentation(root: HTMLElement) {
  if (!fieldsOnly) return;
  root.classList.add("pf-embedded-fields");
  const form = root.querySelector("form");
  if (form && project.title.trim()) form.setAttribute("aria-label", project.title);
}
const base = new URL(".", script.src),
  host = document.createElement("div"),
  mount = document.createElement("div");
// Only count copies of this export, including deferred and query-string scripts.
const instance = Array.from(document.scripts)
  .filter((s) => s.src === script.src)
  .indexOf(script);
const existing = script.previousElementSibling;
if (existing instanceof HTMLElement && existing.dataset.portable === key) {
  render(
    existing,
    project,
    key,
    false,
    endpoint,
    external,
    new URL("hills.jpg", base).href,
    instance,
  );
  applyPresentation(existing);
  existing.inert = false;
} else {
  if (project.theme.logo)
    project.theme.logo = new URL(project.theme.logo, base).href;
  for (const f of project.fields) {
    if (f.type === "image" && f.image) f.image = new URL(f.image, base).href;
  }
  script.before(host);
  const target =
    (displayMode === "shadow" || fieldsOnly)
      ? host.attachShadow({ mode: "open" })
      : host;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("form.css", base).href;
  target.append(link, mount);
  render(
    mount,
    project,
    key,
    false,
    endpoint,
    external,
    new URL("hills.jpg", base).href,
    instance,
  );
  applyPresentation(mount);
}
