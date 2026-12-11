import { Box, Container, Typography, type SxProps } from "@mui/material";
import React from "react";
import { C } from "./theme";

/** 只給螢幕閱讀器讀、畫面上看不到的文字 */
export const srOnly = {
  position: "absolute",
  // 注意：MUI 的 sx 會把 0~1 的數字當百分比，所以一定要寫成 "1px"
  width: "1px",
  height: "1px",
  p: 0,
  m: "-1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;

export const SrOnly: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box component="span" sx={srOnly}>
    {children}
  </Box>
);

interface SectionProps {
  id: string;
  /** 區塊標題的 id，用來設定 aria-labelledby */
  labelId: string;
  dark?: boolean;
  bg?: string;
  children: React.ReactNode;
  sx?: SxProps;
}

/** 每個區塊都是有名稱的 landmark（<section aria-labelledby>），螢幕閱讀器可以直接跳 */
export const Section: React.FC<SectionProps> = ({
  id,
  labelId,
  dark,
  bg,
  children,
  sx,
}) => (
  <Box
    component="section"
    id={id}
    aria-labelledby={labelId}
    className={dark ? "fe-dark" : undefined}
    sx={{
      py: { xs: 9, md: 14 },
      backgroundColor: bg ?? (dark ? C.ink : C.bg),
      color: dark ? C.cream : C.ink,
      ...sx,
    }}
  >
    <Container maxWidth="lg">{children}</Container>
  </Box>
);

interface HeadingProps {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  dark?: boolean;
  align?: "left" | "center";
}

export const SectionHeading: React.FC<HeadingProps> = ({
  id,
  eyebrow,
  title,
  lead,
  dark,
  align = "left",
}) => (
  <Box
    className="fe-reveal"
    sx={{
      mb: { xs: 5, md: 7 },
      maxWidth: align === "center" ? 720 : 760,
      mx: align === "center" ? "auto" : 0,
      textAlign: align,
    }}
  >
    <Typography
      component="p"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        color: dark ? C.sandLight : C.clay,
        fontWeight: 700,
        fontSize: "0.85rem",
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        mb: 2,
        "&::before": {
          content: '""',
          width: 24,
          height: 2,
          backgroundColor: "currentColor",
          borderRadius: 2,
        },
      }}
    >
      {eyebrow}
    </Typography>
    <Typography
      variant="h2"
      id={id}
      sx={{
        fontSize: "clamp(1.9rem, 1.2rem + 2.4vw, 3rem)",
        lineHeight: 1.25,
        letterSpacing: "-0.01em",
        mb: lead ? 2.5 : 0,
      }}
    >
      {title}
    </Typography>
    {lead && (
      <Typography
        sx={{
          color: dark ? C.mutedOnDark : C.muted,
          fontSize: { xs: "1rem", md: "1.08rem" },
          lineHeight: 1.9,
        }}
      >
        {lead}
      </Typography>
    )}
  </Box>
);
