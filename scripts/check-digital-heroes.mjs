import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name === 'page.tsx') out.push(full);
  }
  return out;
}

const pages = walk('src/app/digital');
const importRe = /from ['"](@\/data\/digital\/[^'"]+)['"]/;
const results = [];

for (const pageFile of pages) {
  const text = fs.readFileSync(pageFile, 'utf8');
  const match = text.match(importRe);
  const route = '/' + pageFile.split(path.sep).join('/').replace(/^src\/app\//, '').replace(/\/page\.tsx$/, '');
  results.push({ pageFile, route, dataImport: match?.[1] ?? null, text });
}

// Also pull backgroundImage / heroImage from data files via regex scan
const dataFiles = [];
function walkData(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkData(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) dataFiles.push(full);
  }
}
walkData('src/data/digital');

const heroPaths = new Set();
const pathHits = [];
for (const file of dataFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/backgroundImage:\s*['"]([^'"]+)['"]/g)) {
    heroPaths.add(m[1]);
    pathHits.push({ file, kind: 'backgroundImage', src: m[1] });
  }
  for (const m of text.matchAll(/heroImage:\s*['"]([^'"]+)['"]/g)) {
    heroPaths.add(m[1]);
    pathHits.push({ file, kind: 'heroImage', src: m[1] });
  }
  for (const m of text.matchAll(/posterImage:\s*['"]([^'"]+)['"]/g)) {
    heroPaths.add(m[1]);
    pathHits.push({ file, kind: 'posterImage', src: m[1] });
  }
  // defaults in factories
  for (const m of text.matchAll(/['"](\/images\/services\/digital\/[^'"]+\.(?:webp|png|jpe?g|svg))['"]/g)) {
    heroPaths.add(m[1]);
  }
}

console.log('Digital app pages:', pages.length);
console.log('Unique hero-related paths:', heroPaths.size);
const missing = [];
const ok = [];
for (const src of [...heroPaths].sort()) {
  const exists = fs.existsSync(`public${src}`);
  (exists ? ok : missing).push(src);
  console.log(`${exists ? 'OK' : 'MISSING'} ${src}`);
}
console.log(`\nOK ${ok.length} / Missing ${missing.length}`);
for (const hit of pathHits.filter((h) => missing.includes(h.src))) {
  console.log(`REF ${hit.kind} ${hit.src}`);
  console.log(`  in ${hit.file}`);
}
