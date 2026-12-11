import { createTheme } from "@mui/material/styles";

// V2 色票：沿用品牌的木色系，文字色都至少符合 WCAG AA（4.5:1）
export const C = {
  ink: "#2A1D14", // 深色區塊背景、主要文字
  clay: "#7B5035", // 品牌主色（按鈕、重點文字）
  clayDark: "#5A3620",
  sand: "#C4956A", // 只用在裝飾，不拿來當淺底上的文字（對比不足）
  sandLight: "#E8C49A", // 深色背景上的強調文字
  cream: "#FAF7F4", // 深色背景上的文字
  bg: "#EDE3D6", // 頁面底色：暖砂色（避免大面積白色）
  paper: "#E2D3C0", // 交替區塊底色、標籤與圖示底
  paperHover: "#D8C6B0",
  card: "#F8F2EA", // 卡片：柔和米色，不用純白
  muted: "#5C4A3D", // 淺底上的次要文字
  mutedOnDark: "rgba(250,247,244,0.78)",
  line: "rgba(42,29,20,0.12)",
  lineOnDark: "rgba(250,247,244,0.16)",
};

export const SERIF = '"Noto Serif TC", "Noto Sans TC", serif';
const SANS = '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';

const theme = createTheme({
  palette: {
    primary: { main: C.clay, dark: C.clayDark, contrastText: C.cream },
    secondary: { main: C.sand, contrastText: C.ink },
    background: { default: C.bg, paper: C.card },
    text: { primary: C.ink, secondary: C.muted },
    divider: C.line,
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: SANS,
    h1: { fontFamily: SERIF, fontWeight: 900 },
    h2: { fontFamily: SERIF, fontWeight: 700 },
    h3: { fontWeight: 700 },
    button: { fontWeight: 700, letterSpacing: "0.02em", textTransform: "none" },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 48, paddingInline: 24 },
        sizeLarge: { minHeight: 56, paddingInline: 30, fontSize: "1.05rem" },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { minWidth: 44, minHeight: 44 } },
    },
  },
});

export default theme;
