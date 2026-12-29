// Build and Node tests read the same files. Only the editor bundles the catalog.
import { readFileSync, readdirSync } from "node:fs";
const folder = new URL("./photography/", import.meta.url);
export default Object.fromEntries(
  readdirSync(folder)
    .filter((file) => file.endsWith(".webp"))
    .sort()
    .map((file) => {
      const bytes = readFileSync(new URL(file, folder));
      return [
        file.slice(0, -5),
        "data:image/webp;base64," + bytes.toString("base64"),
      ];
    }),
);
