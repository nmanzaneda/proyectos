// Fails the build when a page points to a file or page that was not generated.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = '/proyectos';
const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
let bad = 0, seen = 0;
for (const page of pages) {
  const html = readFileSync(join('dist', page), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"|url\((\/[^)]+)\)/g)].map((m) => m[1] ?? m[2]);
  for (const ref of refs) {
    seen++;
    const file = ref.startsWith(`${base}/`) ? join('dist', ref.slice(base.length)) : '';
    if (!file || !existsSync(file) || (statSync(file).isDirectory() && !existsSync(join(file, 'index.html')))) { bad++; console.error(`${page}: ${ref}`); }
  }
}
console.log(`${pages.length} pages, ${seen} internal links, ${bad} broken`);
process.exit(bad || !seen ? 1 : 0);
