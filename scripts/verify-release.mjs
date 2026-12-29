import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

// Keep independent results when the Docker service or a browser is missing.
// Do not copy tool output (paths, server responses or test keys) into the report.
mkdirSync(".tmp", { recursive: true });
const results = {};
function check(name, command, args, ready = true, extraEnv = {}) {
  let status = "skipped";
  if (ready) {
    console.log("\n--- " + name + " ---");
    const result = spawnSync(command, args, { stdio: "inherit", env: { ...process.env, ...extraEnv } });
    status = result.status === 0 ? "passed" : "failed";
    if (result.error) console.error(result.error.code);
  }
  results[name] = status;
  writeFileSync(
    ".tmp/verification.json",
    JSON.stringify(results, null, 2) + "\n",
  );
  return status === "passed";
}
const build = check("Model and build", "npm", ["test"]);
const packages = check(
  "Editor, archives and responses",
  "npm",
  ["run", "test:dom"],
  build,
  { PORTABLE_KEEP_TEMPLATE_FIXTURES: "1" },
);
const compose = check("Compose configuration", "docker", [
  "compose",
  "--profile",
  "test",
  "config",
  "--quiet",
]);
check(
  "PHP, storage and local mail sink",
  "docker",
  ["compose", "--profile", "test", "run", "--rm", "verify-php"],
  packages && compose,
);
check(
  "Actual Apache HTTPS, uploads and isolated mail",
  "docker",
  ["compose", "--profile", "test", "run", "--rm", "verify-http"],
  packages && compose,
);
check("nginx/PHP-FPM HTTPS, PHP includes and bounded quota", "node", ["scripts/verify-fpm.mjs"], packages && compose);
check(
  "MySQL actual HTTPS and concurrent submissions",
  "node",
  ["scripts/verify-mysql.mjs"],
  packages && Boolean(process.env.PORTABLE_TEST_SUBNET),
);
check("Browser screenshots and layout", "npm", ["run", "browser"], packages);
check("All 84 extracted ZIPs at desktop and phone widths", "npm", ["run", "browser:templates"], packages);
check("300-field browser import and ZIP", "npm", ["run", "browser:large"], packages);
const framework = check("Locked Bootstrap/Tailwind compatibility dependencies", "node", ["scripts/prepare-frameworks.mjs"], build);
const embeds = check("Actual ZIP embeds in HTML and frameworks", "npm", ["run", "browser:embeds"], packages && framework);
check("Disposable WordPress embed", "node", ["scripts/verify-wordpress.mjs"], embeds && Boolean(process.env.PORTABLE_TEST_SUBNET));
console.table(results);
if (Object.values(results).some((result) => result !== "passed"))
  process.exitCode = 1;
