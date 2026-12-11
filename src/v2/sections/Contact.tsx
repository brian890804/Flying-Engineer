import PhoneIcon from "@mui/icons-material/Phone";
import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import { HOURS, PHONE_DISPLAY, PHONE_TEL, SOCIAL_LINKS } from "../../data/site";
import { C, SERIF } from "../theme";
import { SrOnly } from "../ui";

const Contact: React.FC = () => (
  <Box
    component="section"
    id="contact"
    aria-labelledby="contact-title"
    sx={{ py: { xs: 6, md: 10 }, backgroundColor: C.bg }}
  >
    <Container maxWidth="lg">
      <Box
        className="v2-dark v2-reveal"
        sx={{
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" },
          gap: { xs: 5, md: 8 },
          p: { xs: 4, sm: 6, md: 8 },
          borderRadius: { xs: "28px", md: "40px" },
          backgroundColor: C.ink,
          color: C.cream,
          "&::after": {
            content: '""',
            position: "absolute",
            right: -120,
            top: -120,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(196,149,106,0.28) 0%, transparent 70%)",
            pointerEvents: "none",
          },
        }}
      >
        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Typography
            component="p"
            sx={{ color: C.sandLight, fontWeight: 700, letterSpacing: "0.16em", fontSize: "0.85rem", mb: 2 }}
          >
            CONTACT
          </Typography>
          <Typography
            variant="h2"
            id="contact-title"
            sx={{ fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.2rem)", lineHeight: 1.2, mb: 2.5 }}
          >
            免費到府估價，
            <br />
            先看現場再報價。
          </Typography>
          <Typography sx={{ color: C.mutedOnDark, lineHeight: 1.9, mb: 4, maxWidth: 460 }}>
            來電說明狀況，師傅到現場評估後提供書面報價，報價透明、無隱藏費用。
          </Typography>
          <Box
            component="a"
            href={PHONE_TEL}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.5,
              color: C.cream,
              textDecoration: "none",
              fontFamily: SERIF,
              fontWeight: 900,
              fontSize: "clamp(1.9rem, 1.2rem + 2.6vw, 3rem)",
              fontVariantNumeric: "tabular-nums",
              "&:hover": { color: C.sandLight },
            }}
          >
            <Box
              aria-hidden
              sx={{
                display: "grid",
                placeItems: "center",
                width: { xs: 48, md: 60 },
                height: { xs: 48, md: 60 },
                borderRadius: "50%",
                backgroundColor: C.sandLight,
                color: C.ink,
              }}
            >
              <PhoneIcon />
            </Box>
            <SrOnly>撥打電話：</SrOnly>
            {PHONE_DISPLAY}
          </Box>
        </Box>

        <Box sx={{ position: "relative", zIndex: 1, display: "grid", gap: 4, alignContent: "start" }}>
          <Box>
            <Typography component="h3" sx={{ fontWeight: 700, mb: 1.5 }}>
              服務時間
            </Typography>
            <Box component="dl" sx={{ m: 0, display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 3, rowGap: 1 }}>
              {HOURS.map((h) => (
                <React.Fragment key={h.day}>
                  <Typography component="dt" sx={{ color: C.mutedOnDark }}>
                    {h.day}
                  </Typography>
                  <Typography component="dd" sx={{ m: 0, fontWeight: 700, color: C.sandLight }}>
                    {h.time}
                  </Typography>
                </React.Fragment>
              ))}
            </Box>
          </Box>
          <Box>
            <Typography component="h3" sx={{ fontWeight: 700, mb: 1.5 }}>
              追蹤我們
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", gap: 1 }}>
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <Button
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<Icon aria-hidden />}
                    sx={{
                      color: C.cream,
                      border: `1px solid ${C.lineOnDark}`,
                      "&:hover": { borderColor: C.sandLight, backgroundColor: "rgba(250,247,244,0.06)" },
                    }}
                  >
                    {label}
                    <SrOnly>（另開新視窗）</SrOnly>
                  </Button>
                </li>
              ))}
            </Box>
          </Box>
          <Button
            component="a"
            href={PHONE_TEL}
            variant="contained"
            size="large"
            startIcon={<PhoneIcon aria-hidden />}
            sx={{ backgroundColor: C.sandLight, color: C.ink, "&:hover": { backgroundColor: "#F1D3AE" } }}
          >
            立即撥打，預約估價
          </Button>
        </Box>
      </Box>
    </Container>
  </Box>
);

export default Contact;
