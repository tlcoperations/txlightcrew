// Pre-publish checks: `npm run check`. Builds to a temporary folder, so _site/ is not touched.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tlc-check-'));
execSync(`npx @11ty/eleventy --quiet --output="${out}"`, { stdio: 'inherit' });

const read = (f) => fs.readFileSync(f, 'utf8');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(out);
const names = new Set(files.map((f) => '/' + path.relative(out, f).split(path.sep).join('/')));
const errors = [];
const warnings = [];

// Case-sensitive on every computer, like the web host.
function exists(url) {
  const p = decodeURI(url.split(/[?#]/)[0]);
  return names.has(p) || names.has(p.replace(/\/?$/, '/index.html'));
}
const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&#8217;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–');
const textOf = (html) => decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ''))
  .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ');

const leads = JSON.parse(read('src/_data/leads.json'));
const markets = new Set(leads.markets.map((m) => m.key));
const llms = names.has('/llms.txt') ? read(path.join(out, 'llms.txt')) : '';

for (const file of files.filter((f) => f.endsWith('.html'))) {
  const page = '/' + path.relative(out, file).split(path.sep).join('/').replace(/index\.html$/, '');
  const html = read(file).replace(/<!--[\s\S]*?-->/g, '');
  if (/http-equiv="refresh"/i.test(html)) continue; // redirect page
  const noindex = /name="robots" content="noindex/.test(html);
  const markup = html.replace(/<script[\s\S]*?<\/script>/g, '');

  for (const [, attr, value] of markup.matchAll(/\s(href|src|srcset|data-full|poster)="([^"]*)"/g)) {
    const urls = attr === 'srcset' ? value.split(',').map((s) => s.trim().split(' ')[0]) : [value];
    for (const u of urls) {
      if (u.startsWith('/') && !u.startsWith('//') && !exists(u)) errors.push(`${page}: broken link or file ${u}`);
    }
  }
  for (const [tag] of markup.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(tag)) errors.push(`${page}: image without alt text ${tag.slice(0, 80)}`);
  }
  const h1 = (markup.match(/<h1\b/g) || []).length;
  if (h1 !== 1) errors.push(`${page}: has ${h1} main headings (h1), should have 1`);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) errors.push(`${page}: no title`);
  if (!noindex) {
    if (title.length > 65) warnings.push(`${page}: title is ${title.length} characters (aim for 65 or fewer)`);
    if (!desc || desc.length > 170) warnings.push(`${page}: description is ${desc.length} characters (aim for 70 to 170)`);
    const canonical = (html.match(/rel="canonical" href="([^"]*)"/) || [])[1];
    const expected = 'https://texaslightcrew.com' + page;
    if (canonical !== expected) errors.push(`${page}: canonical is ${canonical}, should be ${expected}`);
    if (llms && page !== '/' && !['/privacy/', '/terms/'].includes(page) && !llms.includes(page)) {
      warnings.push(`${page}: not listed in llms.txt (src/llms.njk)`);
    }
  }

  const market = (html.match(/<body[^>]*data-market="([^"]*)"/) || [])[1];
  if (market && !markets.has(market)) errors.push(`${page}: market "${market}" is not in src/_data/leads.json`);

  const visible = textOf(markup);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(json); } catch (e) { errors.push(`${page}: broken structured data (${e.message})`); continue; }
    const nodes = [].concat(data['@graph'] || data);
    for (const node of nodes.filter((n) => [].concat(n['@type']).includes('FAQPage'))) {
      for (const q of node.mainEntity || []) {
        for (const s of [q.name, q.acceptedAnswer?.text]) {
          if (s && !visible.includes(textOf(s).trim())) {
            errors.push(`${page}: FAQ structured data does not match the page text: "${s.slice(0, 60)}..."`);
          }
        }
      }
    }
  }
}

for (const f of files.filter((f) => f.endsWith('.css'))) {
  for (const [, u] of read(f).matchAll(/url\(\s*['"]?(\/[^'")]+)/g)) {
    if (!exists(u)) errors.push(`${path.basename(f)}: missing file ${u}`);
  }
}

fs.rmSync(out, { recursive: true, force: true });
warnings.forEach((w) => console.log('warning: ' + w));
errors.forEach((e) => console.log('ERROR:   ' + e));
console.log(`\n${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
