import { readFileSync, statSync } from "node:fs";
import { parse } from "../src/model.ts";
const file = process.argv[2];
if (!file || process.argv.length !== 3) {
  console.error(
    "Usage: node --experimental-strip-types scripts/check-template.mjs template.json",
  );
  process.exitCode = 2;
} else {
  try {
    if (!statSync(file).isFile() || statSync(file).size > 6000000)
      throw Error("Choose a file of at most 6 MB.");
    const p = parse(readFileSync(file, "utf8"));
    console.log(
      "Valid Portable Form v1 · " +
        p.lang +
        " · " +
        p.fields.length +
        " fields",
    );
  } catch (e) {
    const reason =
      e instanceof SyntaxError
        ? "Malformed JSON"
        : e.code
          ? "Cannot read file"
          : e.message.split(":")[0];
    console.error(reason);
    process.exitCode = 1;
  }
}
