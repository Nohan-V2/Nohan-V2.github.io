// Génère l'image Open Graph (1200×630) et les favicons PNG à partir de HTML,
// rendus avec Chrome/Chromium en mode headless. Relancer : `npm run images`.
// Variable d'environnement optionnelle : CHROME_PATH.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const pub = join(root, "public");
const font = (pkg, file) => pathToFileURL(join(root, "node_modules/@fontsource", pkg, "files", file)).href;
const jpFont = pathToFileURL(join(root, "src/assets/fonts/noto-sans-jp-900-subset.woff2")).href;

const chrome =
  process.env.CHROME_PATH ??
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].find(existsSync);
if (!chrome) throw new Error("Chrome introuvable : définissez CHROME_PATH.");

const fontFaces = `
@font-face{font-family:"Space Grotesk";font-weight:700;src:url(${font("space-grotesk", "space-grotesk-latin-700-normal.woff2")})}
@font-face{font-family:"JetBrains Mono";font-weight:400;src:url(${font("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff2")})}
@font-face{font-family:"Noto Sans JP";font-weight:900;src:url(${jpFont})}
html,body{margin:0;overflow:hidden}`;

const og = `<!doctype html><html><head><meta charset="utf-8"><style>${fontFaces}
body{width:1200px;height:630px;background:#0F0F12;color:#F2EFE8;font-family:"Space Grotesk";position:relative}
.brand{position:absolute;left:72px;top:64px;display:flex;gap:16px;align-items:center;font-size:30px;font-weight:700;letter-spacing:-.02em}
.mark{width:56px;height:56px;background:#FF4D2E;color:#0F0F12;display:flex;align-items:center;justify-content:center;font:900 28px "Noto Sans JP"}
.ghost{position:absolute;right:56px;top:40px;writing-mode:vertical-rl;font:900 150px/1 "Noto Sans JP";color:#1C1C22;letter-spacing:.05em}
h1{position:absolute;left:72px;top:180px;margin:0;font-size:104px;line-height:.92;letter-spacing:-.045em;font-weight:700}
h1 span{color:#FF4D2E}
.foot{position:absolute;left:72px;right:72px;bottom:64px;padding-top:24px;border-top:1px solid #2A2A31;display:flex;justify-content:space-between;font:400 22px "JetBrains Mono";color:#B5B2AB}
.bar{position:absolute;left:0;right:0;bottom:0;height:12px;background:#FF4D2E}
</style></head><body>
<div class="brand"><div class="mark">能</div>Nolann Seck</div>
<div class="ghost">開発者</div>
<h1>Je code des sites<br>qui ont du <span>caractère</span>.</h1>
<div class="foot"><span>Développeur web &amp; web mobile</span><span>nohan-v2.github.io</span></div>
<div class="bar"></div>
</body></html>`;

const icon = (size) => `<!doctype html><html><head><meta charset="utf-8"><style>${fontFaces}
body{width:${size}px;height:${size}px;background:#FF4D2E;color:#0F0F12;display:flex;align-items:center;justify-content:center;font:900 ${Math.round(size * 0.62)}px/1 "Noto Sans JP"}
</style></head><body>能</body></html>`;

const jobs = [
  { name: "og-image.png", html: og, w: 1200, h: 630 },
  { name: "apple-touch-icon.png", html: icon(180), w: 180, h: 180 },
  { name: "favicon-32.png", html: icon(32), w: 32, h: 32 },
];

const dir = await mkdtemp(join(tmpdir(), "og-"));
try {
  for (const job of jobs) {
    const htmlPath = join(dir, job.name.replace(".png", ".html"));
    await writeFile(htmlPath, job.html);
    const out = join(pub, job.name);
    execFileSync(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--virtual-time-budget=2000",
      `--user-data-dir=${join(dir, "profile")}`,
      `--window-size=${job.w},${job.h}`,
      `--screenshot=${out}`,
      pathToFileURL(htmlPath).href,
    ], { stdio: "ignore" });
    console.log(`✓ public/${job.name}`);
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}

// favicon.svg : le kanji est embarqué en police (sous-ensemble) pour un rendu identique partout.
const jp = (await readFile(join(root, "src/assets/fonts/noto-sans-jp-900-subset.woff2"))).toString("base64");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><style>@font-face{font-family:j;font-weight:900;src:url(data:font/woff2;base64,${jp})}text{font:900 40px j,"Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif}</style><rect width="64" height="64" fill="#FF4D2E"/><text x="32" y="46" text-anchor="middle" fill="#0F0F12">能</text></svg>`;
await writeFile(join(pub, "favicon.svg"), svg);
console.log("✓ public/favicon.svg");
