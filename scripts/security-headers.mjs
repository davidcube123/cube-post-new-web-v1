import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

// Generate hashes from the actual static HTML after each build. Do not copy a
// previous build's hashes; Next's inline hydration data changes between builds.
const project = new URL('../', import.meta.url);
const out = new URL('out/', project).pathname;
const headers = new URL('public/.htaccess', project);
const paths = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? paths(path) : path.endsWith('.html') ? [path] : [];
});
const htmlFiles = paths(out).sort();
if (!htmlFiles.length) throw new Error('No static HTML was generated');
const hashes = new Set();
for (const path of htmlFiles) {
  const html = readFileSync(path, 'utf8').replace(/\r\n?/g, '\n');
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\bsrc\s*=/i.test(match[1])) continue;
    if (!match[2].length) continue;
    hashes.add(`'sha256-${createHash('sha256').update(match[2], 'utf8').digest('base64')}'`);
  }
  if (/<[^>]+\son[a-z]+\s*=\s*["']/i.test(html)) {
    throw new Error(`Inline event handler in ${relative(out, path)}; review before enforcing CSP`);
  }
}
const policy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "frame-src 'none'",
  "form-action 'none'",
  `script-src 'self' ${[...hashes].sort().join(' ')}`.trim(),
  "script-src-attr 'none'",
  // Existing React/CSS interactions use style attributes. Inline JavaScript is
  // not permitted by this exception.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "worker-src 'none'",
  'upgrade-insecure-requests',
].join('; ');
// Keep enough headroom for typical 8 KiB per-header limits. Fail the build rather
// than silently weakening protection if a future larger website exceeds it.
if (Buffer.byteLength(policy) > 7000) throw new Error(`CSP too large (${Buffer.byteLength(policy)} bytes); use per-route policies`);
const base = readFileSync(headers, 'utf8').trimEnd();
writeFileSync(join(out, '.htaccess'), `${base}\n\n# Generated from this exact static build.\n<IfModule mod_headers.c>\n  Header always set Content-Security-Policy "${policy}"\n</IfModule>\n`);
console.log(`CSP generated: ${htmlFiles.length} pages, ${hashes.size} inline script hashes, ${Buffer.byteLength(policy)} bytes`);
