// Génère un sous-ensemble de Noto Sans JP (graisse 900) qui ne contient
// que les caractères japonais réellement utilisés dans `src/`.
// À relancer après l'ajout d'un nouveau kanji : `npm run font:jp`.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = new URL("../src/", import.meta.url);
const OUT = new URL("../src/assets/fonts/noto-sans-jp-900-subset.woff2", import.meta.url);
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
// Hiragana, katakana, kanji (CJK unifiés).
const JP = /[\u3040-\u30ff\u4e00-\u9fff]/gu;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (/\.(astro|ts|md)$/.test(entry.name)) yield path;
  }
}

const chars = new Set();
for await (const file of walk(fileURLToPath(SRC))) {
  for (const c of (await readFile(file, "utf8")).match(JP) ?? []) chars.add(c);
}
const text = [...chars].sort().join("");
if (!text) throw new Error("Aucun caractère japonais trouvé dans src/.");

const css = await (
  await fetch(
    `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&display=swap&text=${encodeURIComponent(text)}`,
    { headers: { "User-Agent": UA } },
  )
).text();
const url = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
if (!url) throw new Error(`Réponse inattendue de Google Fonts :\n${css}`);

const font = Buffer.from(await (await fetch(url)).arrayBuffer());
await writeFile(OUT, font);
console.log(`${chars.size} caractères → ${fileURLToPath(OUT)} (${(font.length / 1024).toFixed(1)} Ko)\n${text}`);
