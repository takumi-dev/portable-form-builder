import { execFileSync, spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const project="portable-form-builder-wordpress-test";
const subnet=process.env.PORTABLE_TEST_SUBNET||"";
function cidr(value){
 const m=value.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);if(!m)return null;
 const a=m.slice(1).map(Number),bits=a.pop();if(a.some(x=>x>255)||bits>32)return null;
 const ip=a.reduce((x,y)=>x*256+y,0),size=2**(32-bits);if(ip%size)return null;
 return [ip,ip+size-1,bits];
}
const target=cidr(subnet);
assert.ok(target&&target[2]>=24&&target[2]<=28&&["10.0.0.0/8","172.16.0.0/12","192.168.0.0/16"].some(s=>{const r=cidr(s);return target[0]>=r[0]&&target[1]<=r[1];}),"Select a checked unused private subnet.");
const docker=(args)=>execFileSync("docker",args,{encoding:"utf8"}).trim();
for(const resource of [["ps","-a","--filter","label=com.docker.compose.project="+project,"--format","{{.ID}}"],["volume","ls","--filter","label=com.docker.compose.project="+project,"--format","{{.Name}}"],["network","ls","--filter","name="+project,"--format","{{.Name}}"]])assert.equal(docker(resource),"","Existing resources must be reviewed separately.");
const networks=docker(["network","ls","-q"]).split(/\s+/).filter(Boolean);
if(networks.length)for(const n of JSON.parse(docker(["network","inspect",...networks])))for(const row of n.IPAM?.Config||[]){const r=cidr(row.Subnet||"");assert.ok(!r||target[1]<r[0]||target[0]>r[1],"Test subnet overlaps an existing Docker network.");}
for(const image of ["wordpress:php8.3-apache","wordpress:cli-php8.3","mariadb:10.11"])docker(["image","inspect",image]);
const compose=["compose","-f","compose.wordpress-test.yaml"];
const run=(args)=>spawnSync("docker",[...compose,...args],{stdio:"inherit"}).status===0;
const cli=(args)=>docker([...compose,"run","--pull","never","--rm","--no-deps","cli","wp",...args]);
assert.ok(run(["config","--quiet"]));
let passed=false;
try{
 assert.ok(run(["up","-d","--pull","never","db","wordpress"]),"WordPress startup");
 assert.ok(run(["exec","-T","wordpress","sh","-ec",'for i in $(seq 1 20); do test -f /var/www/html/wp-config.php && test -f /var/www/html/wp-includes/version.php && exit 0; sleep 1; done; exit 1']),"WordPress initial files");
 assert.ok(run(["exec","-T","wordpress","sh","/lab/wordpress-ssl.sh"]),"Local HTTPS setup");
 console.log("WordPress version",cli(["core","version"]));
 console.log(cli(["core","install","--url=https://wordpress.test","--title=Portable local test","--admin_user=fixture-admin","--admin_password=portable-local-fixture-password","--admin_email=admin@example.org","--skip-email"]));
 const theme=cli(["theme","list","--status=active","--field=name"]);
 const id=cli(["post","create","/lab/wordpress-content.html","--post_type=page","--post_status=publish","--user=fixture-admin","--post_title=Portable embed fixture","--porcelain"]);
 assert.match(id,/^\d+$/);console.log("Theme",theme);
 const result=spawnSync("node",["tests/browser-wordpress.mjs",...process.argv.slice(2)],{stdio:"inherit",env:{...process.env,PORTABLE_WP_PAGE:"https://wordpress.test/?page_id="+id}});
 passed=result.status===0;
}finally{
 if(!run(["down","--volumes"]))passed=false;
}
if(!passed)process.exitCode=1;
