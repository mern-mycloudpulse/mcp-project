import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const uploadDir = path.resolve(process.env.INQUIRY_UPLOAD_DIR || 'uploads/inquiries');

/** Saves an uploaded File under the uploads folder and returns its original and stored names. */
export async function saveFile(file, folder = '') {
  const dir = path.join(uploadDir, folder);
  await mkdir(dir, { recursive: true });
  const key = randomUUID() + path.extname(file.name).toLowerCase();
  await writeFile(path.join(dir, key), Buffer.from(await file.arrayBuffer()));
  return { name: file.name, key };
}

/** Full path of a stored file. */
export function filePath(key, folder = '') {
  return path.join(uploadDir, folder, path.basename(key));
}

/** Sends a stored file back as a download. */
export async function downloadFile(key, name, folder = '') {
  const bytes = await readFile(filePath(key, folder));
  return new Response(bytes, {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(name)}`,
      'Cache-Control': 'private, no-store',
    },
  });
}
