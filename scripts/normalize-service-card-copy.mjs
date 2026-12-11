import fs from 'node:fs';

const path = new URL('../src/data/services/documentServicePages.ts', import.meta.url);
const src = fs.readFileSync(path, 'utf8');

/** @typedef {{ style: string, text: string, list?: boolean }} Para */

function parseParagraphs(block) {
  /** @type {Para[]} */
  const paragraphs = [];
  const re = /\{\s*style:\s*"(HEADING_[123]|NORMAL_TEXT)",\s*text:\s*"((?:\\.|[^"\\])*)"(?:\s*,\s*list:\s*true)?\s*\}/g;
  let match;
  while ((match = re.exec(block))) {
    paragraphs.push({
      style: match[1],
      text: match[2].replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\\\/g, '\\'),
      list: /list:\s*true/.test(match[0]) || undefined,
    });
  }
  return paragraphs;
}

function escapeText(text) {
  return text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function serializeParagraphs(paragraphs) {
  return paragraphs
    .map((p) => {
      const list = p.list ? ',\n        list: true' : '';
      return `      {\n        style: "${p.style}",\n        text: "${escapeText(p.text)}"${list}\n      }`;
    })
    .join(',\n');
}

function cleanTitle(text) {
  return text.replace(/^\d+\.\s*/, '').trim();
}

function isSectionHeading(p) {
  return p.style === 'HEADING_1' || (p.style === 'HEADING_2' && /^\d+\.\s/.test(p.text));
}

function shouldSkipSection(title) {
  return /FAQ|Final CTA|Industries/i.test(title);
}

function sentenceFromParts(parts) {
  const cleaned = parts.map((p) => p.replace(/[.]+$/, '').trim()).filter(Boolean);
  if (!cleaned.length) return '';
  if (cleaned.length === 1) return `${cleaned[0]}.`;
  if (cleaned.length === 2) return `${cleaned[0]} and ${cleaned[1]}.`;
  return `${cleaned.slice(0, -1).join(', ')}, and ${cleaned[cleaned.length - 1]}.`;
}

function buildDescription(paragraphs, bullets) {
  const usefulParas = paragraphs
    .map((p) => p.trim())
    .filter(Boolean)
    .filter((p) => !/^(our .* can include|testing can cover|includes?:?|covering:?)$/i.test(p.replace(/\.$/, '')));

  const intro = usefulParas[0] || '';
  const fromBullets = sentenceFromParts(bullets);

  let text = '';
  if (intro && bullets.length) {
    const base = intro.replace(/:$/, '').replace(/[.]+$/, '');
    const detail = fromBullets.replace(/[.]+$/, '');
    const normalizedDetail = detail
      .split(', ')
      .map((part, index, arr) => {
        const value = part.trim();
        if (!value) return value;
        if (index === arr.length - 1 && /^and\s+/i.test(value)) {
          return `and ${value.replace(/^and\s+/i, '').charAt(0).toLowerCase()}${value.replace(/^and\s+/i, '').slice(1)}`;
        }
        return `${value.charAt(0).toLowerCase()}${value.slice(1)}`;
      })
      .join(', ');
    text = `${base}, covering ${normalizedDetail}.`;
  } else if (intro) {
    text = intro;
  } else if (fromBullets) {
    text = fromBullets;
  } else {
    text = 'Capabilities tailored to this product stage and delivery needs.';
  }

  text = text.replace(/\s+/g, ' ').trim();
  if (!/[.!?]$/.test(text)) text += '.';
  return text;
}

function equalizeSection(descriptions) {
  if (descriptions.length < 2) return descriptions;
  const lengths = descriptions.map((d) => d.length).sort((a, b) => a - b);
  const median = lengths[Math.floor(lengths.length / 2)];
  const maxKeep = Math.max(median + 40, Math.round(median * 1.35));

  return descriptions.map((text) => {
    if (text.length <= maxKeep) return text;
    const window = text.slice(0, maxKeep + 1);
    const sentenceEnd = Math.max(window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '));
    if (sentenceEnd >= Math.min(90, Math.round(median * 0.7))) {
      return text.slice(0, sentenceEnd + 1).trim();
    }
    return text;
  });
}

function normalizePageParagraphs(paragraphs) {
  /** @type {Para[]} */
  const out = [];
  let i = 0;
  while (i < paragraphs.length) {
    const p = paragraphs[i];
    if (!isSectionHeading(p) && !(p.style === 'HEADING_2' && /Final CTA/i.test(p.text))) {
      out.push(p);
      i += 1;
      continue;
    }

    const sectionTitle = cleanTitle(p.text);
    out.push(p);
    i += 1;

    if (shouldSkipSection(sectionTitle)) {
      while (i < paragraphs.length && !isSectionHeading(paragraphs[i]) && !(paragraphs[i].style === 'HEADING_2' && /Final CTA/i.test(paragraphs[i].text))) {
        out.push(paragraphs[i]);
        i += 1;
      }
      continue;
    }

    while (i < paragraphs.length && paragraphs[i].style === 'NORMAL_TEXT') {
      out.push(paragraphs[i]);
      i += 1;
    }

    if (paragraphs[i]?.style === 'HEADING_2' && !/^\d+\.\s/.test(paragraphs[i].text) && !/Final CTA/i.test(paragraphs[i].text)) {
      out.push(paragraphs[i]);
      i += 1;
      while (i < paragraphs.length && paragraphs[i].style === 'NORMAL_TEXT') {
        out.push(paragraphs[i]);
        i += 1;
      }
    }

    /** @type {{ title: string, paragraphs: string[], bullets: string[] }[]} */
    const groups = [];
    while (i < paragraphs.length && paragraphs[i].style === 'HEADING_3') {
      const title = paragraphs[i].text;
      i += 1;
      const gParas = [];
      const gBullets = [];
      while (i < paragraphs.length && paragraphs[i].style === 'NORMAL_TEXT') {
        if (paragraphs[i].list) gBullets.push(paragraphs[i].text);
        else gParas.push(paragraphs[i].text);
        i += 1;
      }
      groups.push({ title, paragraphs: gParas, bullets: gBullets });
    }

    if (!groups.length) continue;

    const drafted = groups.map((g) => buildDescription(g.paragraphs, g.bullets));
    const equalized = equalizeSection(drafted);
    for (let gi = 0; gi < groups.length; gi += 1) {
      out.push({ style: 'HEADING_3', text: groups[gi].title });
      out.push({ style: 'NORMAL_TEXT', text: equalized[gi] });
    }
  }
  return out;
}

// Split pages linearly to avoid catastrophic regex backtracking.
const pageStartRe = /^ {0,2}'([^']+)': \{/gm;
const starts = [];
let startMatch;
while ((startMatch = pageStartRe.exec(src))) {
  starts.push({ slug: startMatch[1], index: startMatch.index });
}

let changedPages = 0;
let listItemsCollapsed = 0;
let cursor = 0;
let next = '';

for (let i = 0; i < starts.length; i += 1) {
  const start = starts[i].index;
  const end = i + 1 < starts.length ? starts[i + 1].index : src.length;
  next += src.slice(cursor, start);
  const block = src.slice(start, end);

  const paragraphsMatch = block.match(/("?paragraphs"?\s*:\s*\[)([\s\S]*?)(\]\s*,?\s*\n\s*\})/);
  if (!paragraphsMatch) {
    next += block;
    cursor = end;
    continue;
  }

  const [fullMatch, prefix, body, suffix] = paragraphsMatch;
  const paragraphs = parseParagraphs(body);
  const beforeLists = paragraphs.filter((p) => p.list).length;
  const normalized = normalizePageParagraphs(paragraphs);
  const afterLists = normalized.filter((p) => p.list).length;
  if (beforeLists !== afterLists || normalized.length !== paragraphs.length) changedPages += 1;
  listItemsCollapsed += Math.max(0, beforeLists - afterLists);

  const rebuilt = block.replace(fullMatch, `${prefix}\n${serializeParagraphs(normalized)}\n    ${suffix}`);
  next += rebuilt;
  cursor = end;
}

next += src.slice(cursor);
fs.writeFileSync(path, next);
console.log(JSON.stringify({ pagesSeen: starts.length, changedPages, listItemsCollapsed, bytes: next.length }, null, 2));
