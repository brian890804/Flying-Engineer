import { CacheProvider } from "@emotion/react";
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import createEmotionCache from "./ssr/createEmotionCache";

const container = document.getElementById("root") as HTMLElement;
const cache = createEmotionCache();
// build 時首頁已預渲染（scripts/prerender.js）；開發模式下 root 是空的
const prerendered = container.hasChildNodes();

const app = (
  <React.StrictMode>
    <CacheProvider value={cache}>
      <App prerendered={prerendered} />
    </CacheProvider>
  </React.StrictMode>
);

if (prerendered) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
