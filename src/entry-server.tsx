// 只在 build 時給 scripts/prerender.js 使用：把頁面輸出成靜態 HTML，
// 讓不執行 JavaScript 的爬蟲（Bing、GPTBot、Perplexity 等）也讀得到完整內容。
import { CacheProvider } from "@emotion/react";
import createEmotionServer from "@emotion/server/create-instance";
import { StrictMode, type ReactNode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import App from "./App";
import createEmotionCache from "./ssr/createEmotionCache";
import V2App from "./v2/V2App";

const PAGES: Record<string, () => ReactNode> = {
  home: () => <App prerendered />,
  v2: () => <V2App />,
};

export async function render(
  page: keyof typeof PAGES = "home",
): Promise<{ html: string; styles: string }> {
  const cache = createEmotionCache();
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache);

  // prerenderToNodeStream 會等所有 lazy / Suspense 內容都載入後才輸出
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <CacheProvider value={cache}>{PAGES[page]()}</CacheProvider>
    </StrictMode>,
  );

  let html = "";
  for await (const chunk of prelude) html += chunk.toString();

  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html));
  return { html, styles };
}
