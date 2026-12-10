// GitHub Pages serves static files only, so give each page route its own
// index.html (and a 404.html fallback). main.jsx picks the page from the URL.
import { copyFile, mkdir } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
for (const route of ['privacy', 'terms', 'privacy-policy', 'terms-of-service']) {
  await mkdir(new URL(`${route}/`, dist), { recursive: true });
  await copyFile(new URL('index.html', dist), new URL(`${route}/index.html`, dist));
}
await copyFile(new URL('index.html', dist), new URL('404.html', dist));
console.log('Added /privacy, /terms and 404.html');
