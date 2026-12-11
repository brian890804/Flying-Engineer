import { CacheProvider } from "@emotion/react";
import React from "react";
import ReactDOM from "react-dom/client";
import createEmotionCache from "../ssr/createEmotionCache";
import V2App from "./V2App";

const container = document.getElementById("root") as HTMLElement;
const app = (
  <React.StrictMode>
    <CacheProvider value={createEmotionCache()}>
      <V2App />
    </CacheProvider>
  </React.StrictMode>
);

// build 時已預渲染（scripts/prerender.js）就接手現有 HTML；開發模式則從零渲染
if (container.hasChildNodes()) ReactDOM.hydrateRoot(container, app);
else ReactDOM.createRoot(container).render(app);
