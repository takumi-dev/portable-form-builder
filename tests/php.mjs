// Preserve the existing local command. Docker runs the same PHP fixture.
import { execFileSync } from "node:child_process";
execFileSync("php", ["tests/requests.php"], { stdio: "inherit" });
