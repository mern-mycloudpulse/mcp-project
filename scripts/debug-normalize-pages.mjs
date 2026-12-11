import fs from 'node:fs';

const path = new URL('../src/data/services/documentServicePages.ts', import.meta.url);
const src = fs.readFileSync(path, 'utf8');
const pageRe = /('[^']+':\s*\{[\s\S]*?paragraphs:\s*\[)([\s\S]*?)(\]\s*\},)/g;
const matched = [];
let m;
while ((m = pageRe.exec(src))) {
  matched.push(m[1].match(/'([^']+)':/)?.[1]);
}
const all = [...src.matchAll(/^\s*'([^']+)':\s*\{/gm)].map((x) => x[1]).filter((x) => x !== 'DocumentParagraph' && !x.includes('/'));
console.log(JSON.stringify({ matchedCount: matched.length, matched, allSlugsApprox: all.filter((s) => s.includes('-') || s.length > 8) }, null, 2));
