// Posle gradnje upisuje strogu Content-Security-Policy u svaku stranu.
// Dozvoljene su samo skripte sa sajta i one ugrađene, prepoznate po otisku.
import { createHash } from "node:crypto";
import { copyFile, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;
await copyFile(new URL("./404.html", import.meta.url), join(out, "404.html"));
for (const extra of ["_not-found.html", "_not-found", "_not-found.txt"]) await rm(join(out, extra), { recursive: true, force: true });

const files = (await readdir(out, { recursive: true })).filter((file) => file.endsWith(".html"));

for (const file of files) {
  const path = join(out, file);
  const html = await readFile(path, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const hashes = new Set();
  for (const [, attributes, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes) || /application\/(ld\+)?json/.test(attributes) || !code) continue;
    hashes.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(" ")} https://static.cloudflareinsights.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "form-action 'self'",
    "base-uri 'none'",
    "object-src 'none'",
  ].join("; ");
  await writeFile(path, html.replace(/<head>/, `<head><meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
  console.log(`CSP: ${file}, ${hashes.size} skripti`);
}
