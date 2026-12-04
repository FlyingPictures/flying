import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { storyImageUrl, storyVideoUrl } from '../lib/cloudinary.ts';

const stories = JSON.parse(await readFile(new URL('../content/home-stories.json', import.meta.url), 'utf8'));

async function readAsset(url, type) {
  const response = await fetch(url, {
    headers: type === 'video' ? { Range: 'bytes=0-31' } : { Accept: 'image/avif,image/webp,image/*' },
    signal: AbortSignal.timeout(60000),
  });
  assert.ok(response.ok, `${response.status} en ${url}: ${response.headers.get('x-cld-error') || response.statusText}`);
  assert.ok(response.headers.get('content-type')?.startsWith(type + '/'), `Se esperaba ${type} en ${url}`);
  const bytes = (await response.arrayBuffer()).byteLength;
  assert.ok(bytes > 0, `Archivo vacío en ${url}`);
  return bytes;
}

const covers = await Promise.all(stories.map(async (story) => {
  const source = story.cover ? { image: story.cover } : story.frames[0];
  return readAsset(storyImageUrl(source, 'cover'), 'image');
}));
const total = covers.reduce((sum, bytes) => sum + bytes, 0);
console.log(`${covers.length} miniaturas · ${total} bytes en total`);
assert.ok(total <= 25000, 'Las portadas superan el presupuesto de 25 KB');

for (const story of stories) {
  for (const frame of story.frames) {
    await readAsset(storyImageUrl(frame, 'viewer'), 'image');
    if (frame.video) await readAsset(storyVideoUrl(frame.video), 'video');
  }
  console.log(`Medios verificados: ${story.id}`);
}
