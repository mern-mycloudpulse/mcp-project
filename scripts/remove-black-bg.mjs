import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const slugs = [
  'yuva-astro',
  'bhagwant-university',
  'caresyspro',
  'circo',
  'supa',
  'penny-pilot',
  'biftech',
  'davypay',
  'porter',
  'mediconnect',
  'nipun-path',
];

const files = ['hero-section.webp', 'cta.webp'];
const root = path.join(process.cwd(), 'public', 'images', 'portfolio');

const COLOR_DIST = 42;
const SOFT_DIST = 28;

function dist(r, g, b, br, bg, bb) {
  const dr = r - br;
  const dg = g - bg;
  const db = b - bb;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

function sampleBg(data, width, height, channels) {
  const points = [
    [2, 2],
    [width - 3, 2],
    [2, height - 3],
    [width - 3, height - 3],
    [Math.floor(width / 2), 2],
    [Math.floor(width / 2), height - 3],
    [2, Math.floor(height / 2)],
    [width - 3, Math.floor(height / 2)],
  ];
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  for (const [x, y] of points) {
    const o = (y * width + x) * channels;
    // Prefer opaque samples; still count low-alpha if needed
    r += data[o];
    g += data[o + 1];
    b += data[o + 2];
    n += 1;
  }
  return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}

function isBg(r, g, b, a, br, bg, bb) {
  if (a < 10) return true;
  return dist(r, g, b, br, bg, bb) <= COLOR_DIST;
}

function bgStrength(r, g, b, br, bg, bb) {
  const d = dist(r, g, b, br, bg, bb);
  if (d <= COLOR_DIST) return 1;
  if (d >= COLOR_DIST + SOFT_DIST) return 0;
  return 1 - (d - COLOR_DIST) / SOFT_DIST;
}

async function removeBg(filePath) {
  const { data, info } = await sharp(filePath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const [br, bg, bb] = sampleBg(data, width, height, channels);

  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let qh = 0;
  let qt = 0;

  const push = (x, y) => {
    const i = y * width + x;
    if (visited[i]) return;
    const o = i * channels;
    if (!isBg(data[o], data[o + 1], data[o + 2], data[o + 3], br, bg, bb)) return;
    visited[i] = 1;
    queue[qt++] = i;
  };

  for (let x = 0; x < width; x++) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    push(0, y);
    push(width - 1, y);
  }

  while (qh < qt) {
    const i = queue[qh++];
    const x = i % width;
    const y = (i / width) | 0;
    if (x > 0) push(x - 1, y);
    if (x + 1 < width) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y + 1 < height) push(x, y + 1);
  }

  let changed = 0;
  for (let i = 0; i < width * height; i++) {
    if (!visited[i]) continue;
    const o = i * channels;
    const strength = bgStrength(data[o], data[o + 1], data[o + 2], br, bg, bb);
    if (strength <= 0) continue;
    const nextA = Math.round(data[o + 3] * (1 - strength));
    if (nextA !== data[o + 3]) changed += 1;
    data[o + 3] = nextA;
  }

  const outBuf = await sharp(data, { raw: { width, height, channels } })
    .webp({ quality: 90, alphaQuality: 100 })
    .toBuffer();
  const outPath = filePath.replace(/(\.[^.]+)$/, '-transparent$1');
  fs.writeFileSync(outPath, outBuf);
  return { outPath, br, bg, bb, changed, total: width * height };
}

for (const slug of slugs) {
  for (const file of files) {
    const full = path.join(root, slug, file);
    if (!fs.existsSync(full)) {
      console.log('MISSING', slug, file);
      continue;
    }
    try {
      const result = await removeBg(full);
      const pct = ((result.changed / result.total) * 100).toFixed(1);
      console.log(
        'OK',
        slug,
        file,
        `bg=rgb(${result.br},${result.bg},${result.bb})`,
        `cleared=${pct}%`,
        '->',
        path.basename(result.outPath),
      );
    } catch (err) {
      console.error('FAIL', slug, file, err.message);
    }
  }
}
