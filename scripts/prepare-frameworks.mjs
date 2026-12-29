import { mkdirSync, copyFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const dir=".tmp/frameworks";
mkdirSync(dir,{recursive:true});
for(const file of ["package.json","package-lock.json","fixture.css"])copyFileSync("tests/frameworks/"+file,dir+"/"+file);
const run=(cmd,args)=>spawnSync(cmd,args,{stdio:"inherit"}).status===0;
assert.ok(run("npm",["ci","--prefix",dir,"--ignore-scripts","--no-audit","--no-fund"]),"Locked compatibility dependencies");
assert.ok(run("node",[dir+"/node_modules/@tailwindcss/cli/dist/index.mjs","-i",dir+"/fixture.css","-o",dir+"/tailwind.css","--minify"]),"Tailwind fixture compilation");
