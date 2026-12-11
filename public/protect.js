/*
 * 基本防護：擋掉一般人常用的開發者工具快捷鍵、檢視原始碼、另存網頁、右鍵與拖曳圖片。
 * 只在正式網站生效，本機開發（localhost、區網 IP）不攔截。
 *
 * 注意：
 * - 前端無法真正阻止開發者工具（瀏覽器選單、view-source: 網址都還是打得開），這只擋一般使用者。
 * - 刻意「不」做開發者工具偵測（例如 disable-devtool 那種偵測到就跳轉／清空頁面）：
 *   Googlebot 用無頭 Chrome 渲染，偵測容易誤判，被收錄成空白頁會直接傷害 SEO，也會誤傷一般客人。
 */
(function () {
  // 本機開發不攔截：localhost、127.0.0.1、::1、*.local、*.localhost，
  // 以及區網 IP（192.168.x.x、10.x.x.x、172.16–31.x.x，方便用手機連開發機測試）
  var host = location.hostname;
  var isLocal =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host === "::1" ||
    /\.(local|localhost)$/.test(host) ||
    /^(10|192\.168)\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host);
  if (isLocal) return;

  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  document.addEventListener(
    "keydown",
    function (e) {
      var key = (e.key || "").toLowerCase();
      var mod = isMac ? e.metaKey : e.ctrlKey;

      var blocked =
        key === "f12" ||
        // Ctrl+Shift+I/J/C/K（Windows/Linux）、⌘⌥I/J/C（Mac）：開發者工具、主控台、元素選取
        (e.ctrlKey && e.shiftKey && ["i", "j", "c", "k"].indexOf(key) !== -1) ||
        (isMac && e.metaKey && e.altKey && ["i", "j", "c"].indexOf(key) !== -1) ||
        // 檢視原始碼：Ctrl+U、⌘⌥U
        (e.ctrlKey && !e.shiftKey && key === "u") ||
        (isMac && e.metaKey && e.altKey && key === "u") ||
        // 另存網頁：Ctrl/⌘+S
        (mod && !e.shiftKey && key === "s");

      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  // 右鍵選單（含「檢查」「另存圖片」）
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  // 拖曳圖片到桌面
  document.addEventListener("dragstart", function (e) {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });
})();
