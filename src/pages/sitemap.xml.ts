import type { APIRoute } from 'astro';

// Every built page, read from the files in src/pages, so a new page joins the sitemap with no
// edit here. Excluded like Astro excludes them: `_` files and folders; also 404 and dynamic routes.
const files = Object.keys(import.meta.glob(['./**/*.astro', '!./**/_*', '!./**/_*/**', '!./404.astro']));

export const GET: APIRoute = ({ site }) => {
  const urls = files
    .map((file) => file.slice(2, -'.astro'.length).replace(/(^|\/)index$/, ''))
    .filter((path) => !path.includes('['))
    .map((path) => `  <url><loc>${new URL(path ? `${path}/` : '', site).href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
