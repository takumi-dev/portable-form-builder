import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';

// Publish only the built browser package, never the development workspace.
// npm chooses a root README automatically; keep exactly one in the archive.
const root = resolve('.');
const output = resolve('.tmp');
mkdirSync(output, { recursive: true });
const stage = mkdtempSync(resolve(output, 'npm-package-'));
const source = JSON.parse(readFileSync('package.json', 'utf8'));
const version = source.version;
const tag = `v${version}`;
const repo = 'https://github.com/takumi-dev/portable-form-builder';
const raw = 'https://raw.githubusercontent.com/takumi-dev/portable-form-builder';
const filenames = ['index.html', 'collection.html', 'gallery.html', 'install.html', 'mail-guide.html', 'setup-preview.html', 'template-agent.md', ...['ja','zh-Hans','zh-Hant','ko','es','fr','de','pt-BR'].map(code => `template-agent-${code}.md`), 'template-example.json', 'THIRD-PARTY.txt', 'LICENSE'];
function copy(path, sourcePath = path) {
  const dst = resolve(stage, path);
  if (!dst.startsWith(stage + '/')) throw Error('Invalid package path');
  mkdirSync(dirname(dst), { recursive: true });
  copyFileSync(resolve(root, sourcePath), dst);
}
try {
  for (const name of filenames) copy(`dist/${name}`, name === 'LICENSE' ? 'LICENSE' : `dist/${name}`);
  copy('LICENSE');
  // Include only checked-in public docs; draft reports and local credentials are excluded.
  const docs = execFileSync('git', ['ls-files', '-z', 'docs/'], { encoding: 'utf8' }).split('\0').filter(Boolean);
  for (const path of docs) copy(path);
  for (const path of ['CHANGELOG.md', 'SECURITY.md']) copy(path);
  // Use absolute URLs so all nine languages and authoring/source-only links work on npm.
  const readme = readFileSync('README.md','utf8').replace(/(!?\[[^\]\n]*\]\()([^\s)]+)(\))/g, (match, before, target, after) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return match;
    return `${before}${before.startsWith('!') ? `${raw}/${tag}/` : `${repo}/blob/${tag}/`}${target}${after}`;
  });
  writeFileSync(resolve(stage,'README.md'), readme);
  const manifest = Object.fromEntries(['name','version','type','license','description','repository','homepage','bugs','keywords','publishConfig'].map(key => [key,source[key]]));
  writeFileSync(resolve(stage,'package.json'), JSON.stringify(manifest,null,2)+'\n');
  const report = JSON.parse(execFileSync('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', output], { cwd:stage, encoding:'utf8' }))[0];
  const paths = report.files.map(entry => entry.path);
  const readmes = paths.filter(path => /^readme(?:\.|$)/i.test(path));
  if (readmes.length !== 1 || readmes[0] !== 'README.md') throw Error('Expected exactly one root README');
  if (!filenames.every(name => paths.includes(`dist/${name}`))) throw Error('Missing built browser asset');
  if (!paths.every(path => path.startsWith('dist/') || path.startsWith('docs/') || ['README.md','LICENSE','CHANGELOG.md','SECURITY.md','package.json'].includes(path))) throw Error('Unexpected package entry');
  const artifact = resolve(output,report.filename);
  const sha = createHash('sha256').update(readFileSync(artifact)).digest('hex');
  writeFileSync(artifact+'.sha256', `${sha}  ${report.filename}\n`);
  console.log(`${report.filename}: ${paths.length} files; one English root README; SHA256 ${sha}`);
} finally {
  rmSync(stage,{recursive:true,force:true});
}
