import fs from 'fs';
import path from 'path';

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue;
      walk(full, out);
    } else out.push(full.split(path.sep).join('/'));
  }
  return out;
}

function resolveTemplateRefs(text) {
  // Match CONST = '/images/services/...' then later `${CONST}/file.ext`
  const constMap = new Map();
  for (const match of text.matchAll(/(?:const|let|var)\s+([A-Za-z0-9_]+)\s*=\s*['"](\/images\/services\/[^'"]+)['"]/g)) {
    constMap.set(match[1], match[2].replace(/\/$/, ''));
  }

  const refs = new Set();
  for (const match of text.matchAll(/\/images\/services\/[A-Za-z0-9_./-]+\.(?:webp|png|jpe?g|svg)/g)) {
    refs.add(match[0]);
  }
  for (const match of text.matchAll(/\$\{([A-Za-z0-9_]+)\}\/([A-Za-z0-9_.-]+\.(?:webp|png|jpe?g|svg))/g)) {
    const base = constMap.get(match[1]);
    if (base) refs.add(`${base}/${match[2]}`);
  }
  return [...refs];
}

const codeFiles = walk('src').filter((file) => /\.(ts|tsx|js|jsx)$/i.test(file));
const missing = [];
const ok = [];
const byFile = [];

for (const file of codeFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const refs = resolveTemplateRefs(text);
  if (!refs.length) continue;
  const fileMissing = [];
  for (const ref of refs) {
    if (fs.existsSync(`public${ref}`)) ok.push(ref);
    else {
      missing.push(ref);
      fileMissing.push(ref);
    }
  }
  if (fileMissing.length) byFile.push({ file, missing: fileMissing });
}

const uniqueMissing = [...new Set(missing)].sort();
console.log(`OK hits: ${ok.length}`);
console.log(`Unique missing: ${uniqueMissing.length}`);
for (const item of uniqueMissing) {
  console.log(`MISSING ${item}`);
  // Suggest webp alternative if svg missing
  if (item.endsWith('.svg')) {
    const webp = item.replace(/\.svg$/i, '.webp');
    if (fs.existsSync(`public${webp}`)) console.log(`  SUGGEST ${webp}`);
  }
  const dir = path.posix.dirname(item.replace(/^\/images/, 'public/images'));
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter((name) => /\.(webp|png|jpe?g|svg)$/i.test(name));
    if (files.length) console.log(`  AVAILABLE in folder: ${files.join(', ')}`);
  } else {
    console.log('  FOLDER MISSING');
  }
}

for (const entry of byFile) {
  console.log(`\nFILE ${entry.file}`);
  for (const ref of entry.missing) console.log(`  ${ref}`);
}
