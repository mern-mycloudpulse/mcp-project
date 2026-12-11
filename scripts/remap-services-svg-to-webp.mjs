import fs from 'fs';

const targets = [
  'src/data/marketingServices.ts',
  'src/data/ewallet.ts',
  'src/data/hireFlutter.ts',
  'src/data/itStaffAugmentation.ts',
  'src/data/industries/elearning.ts',
];

for (const file of targets) {
  if (!fs.existsSync(file)) {
    console.log('skip missing', file);
    continue;
  }

  const original = fs.readFileSync(file, 'utf8');
  const constMap = new Map();
  for (const match of original.matchAll(/(?:const|let|var)\s+([A-Za-z0-9_]+)\s*=\s*['"](\/images\/services\/[^'"]+)['"]/g)) {
    constMap.set(match[1], match[2].replace(/\/$/, ''));
  }

  let replacements = 0;
  let text = original.replace(/\$\{([A-Za-z0-9_]+)\}\/([A-Za-z0-9_.-]+)\.svg/g, (full, key, name) => {
    const base = constMap.get(key);
    if (!base) return full;
    const webp = `${base}/${name}.webp`;
    if (fs.existsSync(`public${webp}`)) {
      replacements += 1;
      return `\${${key}}/${name}.webp`;
    }
    return full;
  });

  text = text.replace(/(\/images\/services\/[A-Za-z0-9_./-]+)\.svg/g, (full, base) => {
    const webp = `${base}.webp`;
    if (fs.existsSync(`public${webp}`)) {
      replacements += 1;
      return webp;
    }
    return full;
  });

  if (text !== original) {
    fs.writeFileSync(file, text);
    console.log(`updated ${file} replacements=${replacements}`);
  } else {
    console.log(`no change ${file}`);
  }
}
