import React from "react";
import { Box, Container, Typography, Divider } from "@mui/material";
import HomeRepairServiceIcon from "@mui/icons-material/HomeRepairService";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import GoogleIcon from "@mui/icons-material/Google";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/p/%E6%B3%A5%E4%BD%9C-%E6%9A%90%E7%BF%94%E9%A3%9B%E7%BF%94%E6%B3%A5%E6%B0%B4%E5%8C%A0-61560625242556/",
    Icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/c0978919652/",
    Icon: InstagramIcon,
  },
  {
    label: "Google 商家",
    href: "https://share.google/qdDmtyUFBvFoPcyNG",
    Icon: GoogleIcon,
  },
];

const SERVICES_LINKS = [
  "泥作工程",
  "磁磚改修",
  "室內改修",
  "防水工程",
  "地坪施工",
  "外牆整修",
];

const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#2A1D14",
        pt: { xs: 6, md: 8 },
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 4,
            mb: 6,
          }}
        >
          {/* Brand column */}
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <HomeRepairServiceIcon sx={{ color: "#C4956A", fontSize: 26 }} />
              <Typography
                sx={{
                  color: "#FAF7F4",
                  fontWeight: 900,
                  fontSize: "1.1rem",
                  letterSpacing: "0.08em",
                }}
              >
                飛翔泥水匠
              </Typography>
            </Box>
            <Typography
              sx={{
                color: "rgba(250,247,244,0.55)",
                fontSize: "0.85rem",
                lineHeight: 1.8,
                mb: 2.5,
              }}
            >
              專業泥作修繕・磁磚改修・室內改修
              <br />
              服務北北基桃地區超過二十年三代傳承
              <br />
              品質保證，免費到府估價
            </Typography>
            <Box
              component="a"
              href="tel:0978919652"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                mb: 1,
                textDecoration: "none",
              }}
            >
              <PhoneIcon sx={{ color: "#C4956A", fontSize: 16 }} />
              <Typography
                sx={{ color: "#D9B090", fontSize: "0.9rem", fontWeight: 600 }}
              >
                0978-919-652
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocationOnIcon sx={{ color: "#C4956A", fontSize: 16 }} />
              <Typography
                sx={{ color: "rgba(250,247,244,0.55)", fontSize: "0.82rem" }}
              >
                基隆・台北・新北・桃園
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1.5, mt: 2 }}>
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <Box
                  key={label}
                  component="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`飛翔泥水匠 ${label}`}
                  sx={{
                    color: "rgba(250,247,244,0.55)",
                    display: "inline-flex",
                    transition: "color 0.2s",
                    "&:hover": { color: "#D9B090" },
                  }}
                >
                  <Icon sx={{ fontSize: 24 }} />
                </Box>
              ))}
            </Box>
          </Box>

          {/* Services column */}
          <Box>
            <Typography
              sx={{
                color: "#FAF7F4",
                fontWeight: 700,
                mb: 2.5,
                fontSize: "0.95rem",
                letterSpacing: "0.05em",
              }}
            >
              服務項目
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
              {SERVICES_LINKS.map((s) => (
                <Typography
                  key={s}
                  onClick={() => scrollTo("services")}
                  sx={{
                    color: "rgba(250,247,244,0.55)",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    transition: "color 0.2s",
                    "&:hover": { color: "#D9B090" },
                  }}
                >
                  {s}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Quick links */}
          <Box>
            <Typography
              sx={{
                color: "#FAF7F4",
                fontWeight: 700,
                mb: 2.5,
                fontSize: "0.95rem",
                letterSpacing: "0.05em",
              }}
            >
              快速導覽
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
              {[
                { label: "首頁", id: "hero" },
                { label: "服務項目", id: "services" },
                { label: "精選案例", id: "gallery" },
                { label: "關於我們", id: "about" },
                { label: "常見問題", id: "faq" },
                { label: "聯絡我們", id: "contact" },
              ].map((link) => (
                <Typography
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  sx={{
                    color: "rgba(250,247,244,0.55)",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    transition: "color 0.2s",
                    "&:hover": { color: "#D9B090" },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography
                sx={{
                  color: "#FAF7F4",
                  fontWeight: 700,
                  mb: 1,
                  fontSize: "0.9rem",
                }}
              >
                在地專頁
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {[
                  { label: "基隆泥作改修", href: "/keelung/" },
                  { label: "台北泥作改修", href: "/taipei/" },
                  { label: "新北泥作改修", href: "/newtaipei/" },
                  { label: "桃園泥作改修", href: "/taoyuan/" },
                ].map((link) => (
                  <Typography
                    key={link.href}
                    component="a"
                    href={link.href}
                    sx={{
                      color: "rgba(250,247,244,0.55)",
                      fontSize: "0.85rem",
                      textDecoration: "none",
                      transition: "color 0.2s",
                      "&:hover": { color: "#D9B090" },
                    }}
                  >
                    {link.label}
                  </Typography>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Business hours */}
          <Box>
            <Typography
              sx={{
                color: "#FAF7F4",
                fontWeight: 700,
                mb: 2.5,
                fontSize: "0.95rem",
                letterSpacing: "0.05em",
              }}
            >
              服務時間
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[
                { day: "週一 至 週五", time: "08:00 – 18:00", available: true },
                { day: "週六", time: "08:00 – 17:00", available: true },
                { day: "週日 / 國定假日", time: "預約制", available: false },
              ].map((item) => (
                <Box key={item.day}>
                  <Typography
                    sx={{
                      color: "rgba(250,247,244,0.55)",
                      fontSize: "0.8rem",
                      mb: 0.2,
                    }}
                  >
                    {item.day}
                  </Typography>
                  <Typography
                    sx={{
                      color: item.available
                        ? "#D9B090"
                        : "rgba(250,247,244,0.35)",
                      fontSize: "0.88rem",
                      fontWeight: 600,
                    }}
                  >
                    {item.time}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: "1px solid rgba(250,247,244,0.07)",
            pt: 3,
            mb: 3,
          }}
        >
          <Typography
            sx={{
              color: "rgba(250,247,244,0.55)",
              fontSize: "0.82rem",
              lineHeight: 1.8,
              textAlign: "center",
            }}
          >
            服務範圍：基隆泥作改修・台北泥作改修・新北泥作改修・桃園泥作改修
          </Typography>
          <Typography
            sx={{
              color: "rgba(250,247,244,0.4)",
              fontSize: "0.78rem",
              textAlign: "center",
              mt: 0.5,
            }}
          >
            磁磚改修・廁所翻修・防水工程・老屋翻新，北北基桃地區免費到府估價
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(250,247,244,0.07)", mb: 3 }} />

        {/* Bottom bar */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Typography
            sx={{ color: "rgba(250,247,244,0.3)", fontSize: "0.8rem" }}
          >
            © {new Date().getFullYear()} 飛翔泥水匠 Flying Engineer. All rights
            reserved.
          </Typography>
          <Typography
            sx={{ color: "rgba(250,247,244,0.3)", fontSize: "0.8rem" }}
          >
            專業泥作修繕 · 北北基桃服務
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
