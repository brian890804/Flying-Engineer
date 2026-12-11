// scripts/prerender.js
// 在 `vite build`（client）與 `vite build --ssr`（server）之後執行：
// 把首頁渲染成完整 HTML 寫回 dist/index.html，
// 讓不執行 JavaScript 的爬蟲也能讀到服務、案例、關於我們等內容。

import { readFileSync, rmSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const ssrDir = resolve(root, "dist-ssr");
const file = resolve(root, "dist/index.html");

const { render } = await import(
  pathToFileURL(resolve(ssrDir, "entry-server.js")).href
);
const { html, styles } = await render();

const ROOT_TAG = '<div id="root"></div>';
let template = readFileSync(file, "utf-8");
if (!template.includes(ROOT_TAG)) {
  console.error('❌ dist/index.html 找不到空的 <div id="root"></div>，無法預渲染');
  process.exit(1);
}
if (html.length < 5000) {
  console.error(`❌ 預渲染結果異常短（${html.length} 字元），請檢查 src/entry-server.tsx`);
  process.exit(1);
}
// 防呆：正式首頁絕對不能有 noindex，否則會被移出 Google 搜尋結果
if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(template)) {
  console.error("❌ dist/index.html 含有 noindex，首頁會被搜尋引擎移除，請檢查 index.html");
  process.exit(1);
}

template = template
  .replace("</head>", `${styles}\n</head>`)
  .replace(ROOT_TAG, `<div id="root">${html}</div>`);
writeFileSync(file, template, "utf-8");
rmSync(ssrDir, { recursive: true, force: true });
console.log(`✅ 首頁已預渲染（${(html.length / 1024).toFixed(1)} KB HTML）: ${file}`);
