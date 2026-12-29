import { execFileSync, spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const project="portable-form-builder-fpm-test";
const docker=(args)=>execFileSync("docker",args,{encoding:"utf8"}).trim();
const compose=["compose","-f","compose.fpm-test.yaml"];
assert.equal(docker(["ps","-a","--filter","label=com.docker.compose.project="+project,"--format","{{.ID}}"]),"","Existing test containers must be reviewed separately.");
assert.equal(docker(["volume","ls","--filter","label=com.docker.compose.project="+project,"--format","{{.Name}}"]),"","Existing test volumes must be reviewed separately.");
for(const name of [process.env.PORTABLE_PHP_FPM_IMAGE||"php:8.3.36-fpm-bookworm","nginx:alpine"])docker(["image","inspect",name]);
function run(args) {
  return spawnSync("docker",[...compose,...args],{stdio:"inherit"}).status===0;
}
assert.ok(run(["config","--quiet"]));
let passed=false;
try {
  assert.ok(run(["up","-d","--pull","never","--wait"]),"FPM/nginx fixture startup");
  assert.ok(run(["exec","-T","php","sh","-ec",'for i in $(seq 1 10); do if php -r \'$c=curl_init("https://portable.test/csv/index.html"); curl_setopt_array($c,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_CAINFO=>"/tmp/portable-http/cert.pem",CURLOPT_RESOLVE=>["portable.test:443:127.0.0.1"],CURLOPT_PROXY=>"",CURLOPT_TIMEOUT=>2]); exit(curl_exec($c)!==false && curl_getinfo($c,CURLINFO_RESPONSE_CODE)===200?0:1);\'; then exit 0; fi; sleep 1; done; exit 1']),"HTTPS readiness");
  passed=run(["exec","-T","-e","PORTABLE_TEST_FPM=1","php","php","/lab/http.php"]);
} finally {
  if(!run(["down","--volumes"]))passed=false; // owned fixture only
}
if(!passed)process.exitCode=1;
