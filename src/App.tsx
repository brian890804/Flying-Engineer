import { Box, CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";
import React, { useEffect } from "react";
import About from "./sections/About";
import Areas from "./sections/Areas";
import Contact from "./sections/Contact";
import Faq from "./sections/Faq";
import Footer from "./sections/Footer";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import MobileBar from "./sections/MobileBar";
import Process from "./sections/Process";
import Services from "./sections/Services";
import Works from "./sections/Works";
import theme, { C } from "./theme";

const globalStyles = (
  <GlobalStyles
    styles={{
      html: { scrollBehavior: "smooth" },
      // 文字不能被反白選取（只擋一般使用者，無法防止檢視原始碼複製）
      body: {
        WebkitUserSelect: "none",
        userSelect: "none",
        WebkitTouchCallout: "none",
      },
      // 錨點跳轉時不要被固定的 header 擋住
      "section[id]": { scrollMarginTop: 72 },
      // 點頁內連結後焦點會移到區塊上，不需要顯示外框
      "section[tabindex='-1']:focus, main:focus": { outline: "none" },
      // 鍵盤操作時清楚的焦點框（滑鼠點擊不顯示）
      ":focus-visible": {
        outline: `3px solid ${C.clay}`,
        outlineOffset: 3,
        borderRadius: 6,
      },
      ".fe-dark :focus-visible": { outlineColor: C.sandLight },
      "@keyframes fe-enter": {
        from: { opacity: 0, transform: "translateY(24px)" },
        to: { opacity: 1, transform: "none" },
      },
      "@keyframes fe-reveal": {
        from: { opacity: 0, transform: "translateY(32px)" },
        to: { opacity: 1, transform: "none" },
      },
      "@media (prefers-reduced-motion: no-preference)": {
        // 首屏進場：純 CSS，不需要 JS，內容一定會出現
        ".fe-enter": {
          animation: "fe-enter 0.8s cubic-bezier(.2,.7,.2,1) both",
        },
        ".fe-enter-delay": { animationDelay: "0.15s" },
        // 捲動進場：只在支援 scroll-driven animation 的瀏覽器啟用，不支援就直接顯示
        "@supports (animation-timeline: view())": {
          ".fe-reveal": {
            animation: "fe-reveal linear both",
            animationTimeline: "view()",
            animationRange: "entry 0% entry 35%",
          },
        },
      },
      // 使用者在系統設定「減少動態效果」時，關掉所有動畫與平滑捲動
      "@media (prefers-reduced-motion: reduce)": {
        html: { scrollBehavior: "auto" },
        "*, *::before, *::after": {
          animationDuration: "0.01ms !important",
          transitionDuration: "0.01ms !important",
        },
      },
    }}
  />
);

const SkipLink: React.FC = () => (
  <Box
    component="a"
    href="#main"
    sx={{
      position: "absolute",
      left: 16,
      top: -100,
      zIndex: 2000,
      px: 2.5,
      py: 1.5,
      borderRadius: 999,
      backgroundColor: C.ink,
      color: C.cream,
      fontWeight: 700,
      textDecoration: "none",
      "&:focus": { top: 12 },
    }}
  >
    跳到主要內容
  </Box>
);

/**
 * 頁內連結（#works、#contact…）改成平滑捲動、但不把 #xxx 寫進網址。
 * 否則點過「免費估價」後網址會變成 /#contact，iPhone 重新整理就會直接跳到頁尾。
 * 從外部帶 # 進來（例如 /#gallery）仍會先跳到該區塊，之後才把 # 從網址拿掉。
 */
function useInPageLinks() {
  useEffect(() => {
    const clearHash = () => {
      if (location.hash)
        history.replaceState(
          history.state,
          "",
          location.pathname + location.search,
        );
    };
    clearHash();

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      const target = id === "top" ? document.body : document.getElementById(id);
      if (!target) return;
      e.preventDefault();

      // 等手機選單（Drawer）關閉、解除捲動鎖定後再捲動
      setTimeout(() => {
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches;
        if (id === "top")
          window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
        else
          target.scrollIntoView({
            behavior: smooth ? "smooth" : "auto",
            block: "start",
          });
        // 鍵盤／螢幕閱讀器使用者的焦點也移到該區塊
        if (id !== "top") {
          if (!target.hasAttribute("tabindex"))
            target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
        clearHash();
      }, 50);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

const App: React.FC = () => {
  useInPageLinks();
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {globalStyles}
      <SkipLink />
      <Header />
      <Box component="main" id="main" tabIndex={-1} sx={{ outline: "none" }}>
        <Hero />
        <Works />
        <Services />
        <Process />
        <About />
        <Areas />
        <Faq />
        <Contact />
      </Box>
      <Footer />
      <MobileBar />
    </ThemeProvider>
  );
};

export default App;
