import { Box, Container, Typography } from "@mui/material";
import React from "react";
import { AREAS, PHONE_DISPLAY, PHONE_TEL, SOCIAL_LINKS } from "../../data/site";
import { C } from "../theme";
import { SrOnly } from "../ui";
import { NAV } from "./Header";

const linkSx = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: 36,
  color: C.mutedOnDark,
  textDecoration: "none",
  fontSize: "0.92rem",
  "&:hover": { color: C.cream, textDecoration: "underline" },
} as const;

const Footer: React.FC = () => (
  <Box
    component="footer"
    className="v2-dark"
    sx={{
      backgroundColor: C.ink,
      color: C.cream,
      pt: { xs: 7, md: 9 },
      // 手機底部有固定的撥號列，多留空間避免擋住內容
      pb: { xs: 14, md: 5 },
    }}
  >
    <Container maxWidth="lg">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.4fr 1fr 1fr 1fr" },
          gap: { xs: 4, md: 6 },
          pb: 6,
          borderBottom: `1px solid ${C.lineOnDark}`,
        }}
      >
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
            <Box component="img" src="/logo192.png" alt="" width={40} height={40} sx={{ borderRadius: "50%" }} />
            <Typography sx={{ fontWeight: 900, fontSize: "1.15rem", letterSpacing: "0.04em" }}>
              飛翔泥水匠
            </Typography>
          </Box>
          <Typography sx={{ color: C.mutedOnDark, lineHeight: 1.9, fontSize: "0.92rem", mb: 2 }}>
            專業泥作修繕・磁磚改修・浴室翻修・防水工程
            <br />
            三代傳承，服務北北基桃
          </Typography>
          <Box component="a" href={PHONE_TEL} sx={{ ...linkSx, color: C.sandLight, fontWeight: 700, fontSize: "1.05rem" }}>
            <SrOnly>撥打電話：</SrOnly>
            {PHONE_DISPLAY}
          </Box>
        </Box>

        <Box component="nav" aria-labelledby="footer-nav-title">
          <Typography id="footer-nav-title" component="h2" sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
            本頁導覽
          </Typography>
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
            {[...NAV, { href: "#contact", label: "聯絡我們" }].map((n) => (
              <li key={n.href}>
                <Box component="a" href={n.href} sx={linkSx}>
                  {n.label}
                </Box>
              </li>
            ))}
          </Box>
        </Box>

        <Box component="nav" aria-labelledby="footer-areas-title">
          <Typography id="footer-areas-title" component="h2" sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
            在地專頁
          </Typography>
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
            {AREAS.map((a) => (
              <li key={a.href}>
                <Box component="a" href={a.href} sx={linkSx}>
                  {a.city.replace("市", "")}泥作改修
                </Box>
              </li>
            ))}
          </Box>
        </Box>

        <Box>
          <Typography component="h2" sx={{ fontWeight: 700, fontSize: "0.95rem", mb: 1.5 }}>
            社群
          </Typography>
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <Box component="a" href={href} target="_blank" rel="noopener noreferrer" sx={{ ...linkSx, gap: 1 }}>
                  <Icon aria-hidden sx={{ fontSize: 20 }} />
                  {label}
                  <SrOnly>（另開新視窗）</SrOnly>
                </Box>
              </li>
            ))}
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          gap: 1,
          pt: 3,
          color: C.mutedOnDark,
          fontSize: "0.85rem",
        }}
      >
        <span>© {new Date().getFullYear()} 飛翔泥水匠 Flying Engineer</span>
        <span>
          目前為 V2 改版預覽・
          <Box component="a" href="/" sx={{ color: C.sandLight }}>
            回到現行版本
          </Box>
        </span>
      </Box>
    </Container>
  </Box>
);

export default Footer;
