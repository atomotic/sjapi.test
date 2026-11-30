// Builds content/news-index.json from content/news/*.json.
// The index lives outside content/news so Sveltia doesn't list it as an entry.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dir = 'content/news';
const out = 'content/news-index.json';

const files = (await readdir(dir)).filter((f) => f.endsWith('.json')).sort();

const items = await Promise.all(
  files.map(async (file) => ({
    file,
    ...JSON.parse(await readFile(join(dir, file), 'utf8')),
  })),
);

items.sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')));

await writeFile(out, JSON.stringify({ count: items.length, items }, null, 2) + '\n');
console.log(`Wrote ${out} (${items.length} items)`);
