import fs from 'node:fs';

const path = new URL('../src/data/services/documentServicePages.ts', import.meta.url);
const src = fs.readFileSync(path, 'utf8');
const re = /\{\s*style:\s*"(HEADING_[123]|NORMAL_TEXT)",\s*text:\s*"((?:\\.|[^"\\])*)"(?:\s*,\s*list:\s*true)?\s*\}/g;

const pageBlocks = [...src.matchAll(/'([^']+)':\s*\{[\s\S]*?paragraphs:\s*\[([\s\S]*?)\]\s*\},?/g)];
const offenders = [];

for (const [, slug, body] of pageBlocks) {
  const paragraphs = [];
  let m;
  const local = new RegExp(re.source, 'g');
  while ((m = local.exec(body))) {
    paragraphs.push({ style: m[1], text: m[2], list: /list:\s*true/.test(m[0]) });
  }

  let section = '';
  let group = '';
  let inIndustries = false;
  let inFaq = false;
  for (const p of paragraphs) {
    if (p.style === 'HEADING_2' && /^\d+\.\s/.test(p.text)) {
      section = p.text.replace(/^\d+\.\s*/, '');
      inIndustries = /Industries/i.test(section);
      inFaq = /FAQ/i.test(section);
      group = '';
      continue;
    }
    if (p.style === 'HEADING_2' && /Final CTA/i.test(p.text)) {
      section = 'Final CTA';
      inIndustries = false;
      inFaq = false;
      group = '';
      continue;
    }
    if (p.style === 'HEADING_3') {
      group = p.text;
      continue;
    }
    if (p.list && group && !inIndustries && !inFaq) {
      offenders.push({ slug, section, group, text: p.text });
    }
  }
}

const bySection = {};
for (const o of offenders) {
  const key = `${o.slug} :: ${o.section}`;
  bySection[key] = (bySection[key] || 0) + 1;
}

console.log(JSON.stringify({ offenderItems: offenders.length, sections: bySection, sample: offenders.slice(0, 20) }, null, 2));
