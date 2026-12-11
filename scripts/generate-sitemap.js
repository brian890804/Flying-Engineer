// scripts/generate-sitemap.js
// 由 `pnpm build` 在 vite build 之後執行，直接輸出到 dist/sitemap.xml
// （寫到 public/ 的話要等下一次 build 才會進 dist，因此不再這樣做）

import { existsSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_URL = (
  process.env.VITE_SITE_URL || "https://flying-engineer.com.tw"
).replace(/\/$/, "");
const today = new Date().toISOString().split("T")[0];
const distDir = resolve(__dirname, "../dist");

const REGIONS = ["keelung", "taipei", "newtaipei", "taoyuan"];

/** 每筆 url 的 alternates 會輸出成 hreflang（同組頁面互相列出，含自己） */
const urls = [
  {
    loc: "/",
    priority: "1.0",
    changefreq: "monthly",
    alternates: [{ hreflang: "zh-TW", href: "/" }, { hreflang: "x-default", href: "/" }],
  },
];

for (const region of REGIONS) {
  const alternates = [
    { hreflang: "zh-TW", href: `/${region}/` },
    { hreflang: "en", href: `/en/${region}/` },
    { hreflang: "x-default", href: `/${region}/` },
  ];
  urls.push({ loc: `/${region}/`, priority: "0.8", changefreq: "monthly", alternates });
  urls.push({ loc: `/en/${region}/`, priority: "0.5", changefreq: "monthly", alternates });
}

for (const { loc } of urls) {
  const file = resolve(distDir, `.${loc}index.html`);
  if (!existsSync(file)) {
    console.error(`❌ sitemap 列出的頁面不存在：${loc}（${file}）`);
    process.exit(1);
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    ({ loc, priority, changefreq, alternates }) => `  <url>
    <loc>${SITE_URL}${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates
  .map(
    ({ hreflang, href }) =>
      `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${href}" />`,
  )
  .join("\n")}
  </url>`,
  )
  .join("\n")}
</urlset>
`;

const outPath = resolve(distDir, "sitemap.xml");
writeFileSync(outPath, sitemap, "utf-8");
console.log(`✅ sitemap.xml 已產生（${urls.length} 個網址）: ${outPath}`);
