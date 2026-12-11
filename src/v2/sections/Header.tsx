import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import PhoneIcon from "@mui/icons-material/Phone";
import {
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL } from "../../data/site";
import { C } from "../theme";

export const NAV = [
  { href: "#works", label: "施工案例" },
  { href: "#services", label: "服務項目" },
  { href: "#process", label: "施工流程" },
  { href: "#about", label: "關於我們" },
  { href: "#faq", label: "常見問題" },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Box
      component="header"
      className="v2-dark"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 1100,
        backgroundColor: "rgba(42,29,20,0.92)",
        backdropFilter: "saturate(1.4) blur(14px)",
        WebkitBackdropFilter: "saturate(1.4) blur(14px)",
        borderBottom: "1px solid",
        borderColor: scrolled ? C.lineOnDark : "transparent",
        transition: "border-color 0.2s ease",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{ display: "flex", alignItems: "center", gap: 2, height: 72 }}
      >
        <Box
          component="a"
          href="#top"
          aria-label="飛翔泥水匠，回到頁首"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1.25,
            color: C.cream,
            textDecoration: "none",
            minHeight: 44,
          }}
        >
          <Box
            component="img"
            src="/logo192.png"
            alt=""
            width={40}
            height={40}
            sx={{ borderRadius: "50%" }}
          />
          <Typography
            component="span"
            sx={{ fontWeight: 900, fontSize: "1.1rem", letterSpacing: "0.04em" }}
          >
            飛翔泥水匠
          </Typography>
        </Box>

        <Box
          component="nav"
          aria-label="主要導覽"
          sx={{ ml: "auto", display: { xs: "none", md: "block" } }}
        >
          <Box
            component="ul"
            sx={{ display: "flex", gap: 0.5, listStyle: "none", m: 0, p: 0 }}
          >
            {NAV.map((item) => (
              <li key={item.href}>
                <Box
                  component="a"
                  href={item.href}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: 44,
                    px: 1.5,
                    borderRadius: 999,
                    color: C.mutedOnDark,
                    fontWeight: 500,
                    fontSize: "0.95rem",
                    textDecoration: "none",
                    transition: "color 0.2s, background-color 0.2s",
                    "&:hover": { color: C.cream, backgroundColor: "rgba(250,247,244,0.08)" },
                  }}
                >
                  {item.label}
                </Box>
              </li>
            ))}
          </Box>
        </Box>

        <Button
          component="a"
          href={PHONE_TEL}
          variant="contained"
          startIcon={<PhoneIcon aria-hidden />}
          sx={{
            display: { xs: "none", md: "inline-flex" },
            ml: 1,
            backgroundColor: C.sandLight,
            color: C.ink,
            "&:hover": { backgroundColor: "#F1D3AE" },
          }}
        >
          <Box component="span" sx={{ fontVariantNumeric: "tabular-nums" }}>
            {PHONE_DISPLAY}
          </Box>
        </Button>

        <IconButton
          onClick={() => setOpen(true)}
          aria-label="開啟選單"
          aria-expanded={open}
          aria-controls="v2-mobile-menu"
          sx={{ ml: "auto", display: { md: "none" }, color: C.cream }}
        >
          <MenuIcon />
        </IconButton>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            id: "v2-mobile-menu",
            "aria-label": "網站選單",
            sx: {
              width: "min(86vw, 360px)",
              backgroundColor: C.bg,
              p: 3,
              display: "flex",
              flexDirection: "column",
            },
          },
        }}
      >
        <IconButton
          onClick={() => setOpen(false)}
          aria-label="關閉選單"
          sx={{ alignSelf: "flex-end", color: C.ink }}
        >
          <CloseIcon />
        </IconButton>
        <Box component="nav" aria-label="手機版導覽" sx={{ mt: 2 }}>
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
            {NAV.map((item) => (
              <li key={item.href}>
                <Box
                  component="a"
                  href={item.href}
                  onClick={() => setOpen(false)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    minHeight: 56,
                    fontFamily: '"Noto Serif TC", serif',
                    fontWeight: 700,
                    fontSize: "1.35rem",
                    color: C.ink,
                    textDecoration: "none",
                    borderBottom: `1px solid ${C.line}`,
                  }}
                >
                  {item.label}
                </Box>
              </li>
            ))}
            <li>
              <Box
                component="a"
                href="#contact"
                onClick={() => setOpen(false)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  minHeight: 56,
                  fontFamily: '"Noto Serif TC", serif',
                  fontWeight: 700,
                  fontSize: "1.35rem",
                  color: C.ink,
                  textDecoration: "none",
                }}
              >
                聯絡我們
              </Box>
            </li>
          </Box>
        </Box>
        <Button
          component="a"
          href={PHONE_TEL}
          variant="contained"
          size="large"
          startIcon={<PhoneIcon aria-hidden />}
          sx={{ mt: "auto" }}
        >
          撥打 {PHONE_DISPLAY}
        </Button>
      </Drawer>
    </Box>
  );
};

export default Header;
