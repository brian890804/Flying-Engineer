import { Box, CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";
import React from "react";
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
      // 鍵盤操作時清楚的焦點框（滑鼠點擊不顯示）
      ":focus-visible": {
        outline: `3px solid ${C.clay}`,
        outlineOffset: 3,
        borderRadius: 6,
      },
      ".v2-dark :focus-visible": { outlineColor: C.sandLight },
      "@keyframes v2-enter": {
        from: { opacity: 0, transform: "translateY(24px)" },
        to: { opacity: 1, transform: "none" },
      },
      "@keyframes v2-reveal": {
        from: { opacity: 0, transform: "translateY(32px)" },
        to: { opacity: 1, transform: "none" },
      },
      "@media (prefers-reduced-motion: no-preference)": {
        // 首屏進場：純 CSS，不需要 JS，內容一定會出現
        ".v2-enter": { animation: "v2-enter 0.8s cubic-bezier(.2,.7,.2,1) both" },
        ".v2-enter-delay": { animationDelay: "0.15s" },
        // 捲動進場：只在支援 scroll-driven animation 的瀏覽器啟用，不支援就直接顯示
        "@supports (animation-timeline: view())": {
          ".v2-reveal": {
            animation: "v2-reveal linear both",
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

const V2App: React.FC = () => (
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

export default V2App;
