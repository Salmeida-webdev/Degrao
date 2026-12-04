import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const publicOutput = path.join(output, "public");
const workerOutput = path.join(output, "worker");

await rm(output, { recursive: true, force: true });
await mkdir(publicOutput, { recursive: true });
await mkdir(workerOutput, { recursive: true });

const [html, css, js, logo] = await Promise.all([
  readFile(path.join(root, "app", "index.html"), "utf8"),
  readFile(path.join(root, "app", "app.css"), "utf8"),
  readFile(path.join(root, "app", "app.js"), "utf8"),
  readFile(path.join(root, "assets", "brand-logo.png"))
]);

const cssVersion = createHash("sha256").update(css).digest("hex").slice(0, 12);
const logoVersion = createHash("sha256").update(logo).digest("hex").slice(0, 12);
const versionedJs = js.replaceAll('"/brand-logo.png"', '"/brand-logo.png?v=' + logoVersion + '"');
if (versionedJs === js) throw new Error("Não foi possível versionar a logo da aplicação.");
const jsVersion = createHash("sha256").update(versionedJs).digest("hex").slice(0, 12);
const versionedHtml = html
  .replace('href="/app.css"', 'href="/app.css?v=' + cssVersion + '"')
  .replace('src="/app.js"', 'src="/app.js?v=' + jsVersion + '"')
  .replaceAll('src="/brand-logo.png"', 'src="/brand-logo.png?v=' + logoVersion + '"')
  .replace('content="/brand-logo.png"', 'content="/brand-logo.png?v=' + logoVersion + '"');

if (versionedHtml === html) throw new Error("Não foi possível versionar os assets da aplicação.");

await Promise.all([
  writeFile(path.join(publicOutput, "index.html"), versionedHtml),
  writeFile(path.join(publicOutput, "app.css"), css),
  writeFile(path.join(publicOutput, "app.js"), versionedJs),
  writeFile(path.join(publicOutput, "brand-logo.png"), logo),
  cp(path.join(root, "worker", "index.js"), path.join(workerOutput, "index.js")),
  cp(path.join(root, "drizzle"), path.join(output, "drizzle"), { recursive: true })
]);

console.log("Build pronto: interface estática versionada, Worker API e migrações D1.");
