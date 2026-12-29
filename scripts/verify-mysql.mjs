import { execFileSync, spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const subnet=process.env.PORTABLE_TEST_SUBNET||"";
function cidr(value) {
  const m=value.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if(!m)return null;
  const nums=m.slice(1).map(Number),bits=nums.pop();
  if(nums.some(x=>x>255)||bits>32)return null;
  const ip=nums.reduce((a,b)=>a*256+b,0), size=2**(32-bits);
  if(ip%size!==0)return null;
  return [ip,ip+size-1,bits];
}
const target=cidr(subnet);
assert.ok(target && target[2]>=24 && target[2]<=28 && ["10.0.0.0/8","172.16.0.0/12","192.168.0.0/16"].some(net=>{const n=cidr(net);return target[0]>=n[0]&&target[1]<=n[1];}),"Choose an unused private /24 to /28 in PORTABLE_TEST_SUBNET and verify host routes.");
const docker=(args)=>execFileSync("docker",args,{encoding:"utf8"}).trim();
const project="portable-form-builder-mysql-test";
assert.equal(docker(["ps","-a","--filter","label=com.docker.compose.project="+project,"--format","{{.ID}}"]),"","Existing test project must be stopped or reviewed separately.");
assert.equal(docker(["network","ls","--filter","name="+project,"--format","{{.Name}}"]),"","Existing test network must be reviewed separately.");
const ids=docker(["network","ls","-q"]).split(/\s+/).filter(Boolean);
if(ids.length) {
  for(const network of JSON.parse(docker(["network","inspect",...ids]))) {
    for(const entry of network.IPAM?.Config||[]) {
      const current=cidr(entry.Subnet||"");
      assert.ok(!current||target[1]<current[0]||target[0]>current[1],"Selected test subnet overlaps an existing Docker network.");
    }
  }
}
for (const name of ["mysql:8.4","php:8.4-apache"]) docker(["image","inspect",name]);
const compose=["compose","-f","compose.mysql-test.yaml"];
function run(args) {
    const result=spawnSync("docker",[...compose,...args],{stdio:"inherit"});
    return result.status===0;
}
assert.ok(run(["config","--quiet"]),"MySQL Compose configuration");
assert.ok(run(["build","--pull=false","verify-http"]),"Test PHP/MySQL image build");
let passed = false;
try {
    passed=run(["run","--pull","never","--rm","verify-http"]);
} finally {
    if(!run(["down","--volumes"])) passed=false; // Only the dedicated project checked above.
}
if(!passed)process.exitCode=1;
