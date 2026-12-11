import createCache from "@emotion/cache";

// 前後端共用同一個 key，client 才能接手預渲染時輸出到 <head> 的樣式
export default function createEmotionCache() {
  return createCache({ key: "css" });
}
