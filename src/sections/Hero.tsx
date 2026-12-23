import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import VerifiedIcon from "@mui/icons-material/Verified";
import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import { STATS } from "../data/site";
import { C } from "../theme";

const HERO_STATS = STATS.slice(0, 3);

const Hero: React.FC = () => (
  <Box
    component="section"
    id="top"
    aria-labelledby="hero-title"
    className="fe-dark"
    sx={{
      position: "relative",
      overflow: "hidden",
      pt: { xs: 4, md: 5 },
      pb: { xs: 8, md: 5 },
      // 電腦版首屏撐滿視窗（73px 為導覽列含底線），內容垂直置中
      display: { md: "grid" },
      alignItems: "center",
      minHeight: { md: "calc(100svh - 73px)" },
      // 矮螢幕（小筆電）縮小留白，數據才不會被切到
      "@media (min-width: 900px) and (max-height: 720px)": {
        py: 2.5,
        "& .hero-actions": { mb: 3 },
      },
      // 背景淡淡的木色光暈，取代舊版整片深色遮罩
      color: C.cream,
      background: `radial-gradient(55% 60% at 80% 20%, rgba(196,149,106,0.28) 0%, transparent 70%), radial-gradient(40% 40% at 0% 100%, rgba(123,80,53,0.35) 0%, transparent 70%), ${C.ink}`,
    }}
  >
    {/* 舊版網址錨點 /#hero 相容 */}
    <Box id="hero" aria-hidden sx={{ position: "absolute", top: 0 }} />
    <Container
      maxWidth="lg"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
        },
        gap: { xs: 5, md: 8 },
        alignItems: "center",
      }}
    >
      <Box className="fe-enter">
        <Typography
          component="p"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            px: 1.75,
            py: 0.75,
            mb: 3,
            borderRadius: 999,
            backgroundColor: "rgba(250,247,244,0.08)",
            border: `1px solid ${C.lineOnDark}`,
            color: C.sandLight,
            fontWeight: 700,
            fontSize: "0.9rem",
          }}
        >
          <Box
            component="span"
            aria-hidden
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#6CC28B",
              boxShadow: "0 0 0 4px rgba(108,194,139,0.22)",
            }}
          />
          飛翔泥水匠・三代傳承
        </Typography>

        <Typography
          variant="h1"
          id="hero-title"
          sx={{
            fontSize: "clamp(2.1rem, 1.2rem + 3.4vw, 3.9rem)",
            lineHeight: 1.18,
            // 中文不在詞中間斷行，只在標點處換行
            wordBreak: "keep-all",
            "& > span": { display: "block" },
            letterSpacing: "-0.02em",
            mb: 3,
          }}
        >
          北北基桃泥作改修，
          <Box component="span" sx={{ display: "block", color: C.sandLight }}>
            交給三代匠人的手。
          </Box>
        </Typography>

        <Typography
          sx={{
            color: C.mutedOnDark,
            fontSize: { xs: "1.05rem", md: "1.15rem" },
            lineHeight: 1.9,
            maxWidth: 540,
            mb: 4,
          }}
        >
          磁磚改修・浴室廁所翻修・防水工程一站到位。20
          年以上泥作經驗，報價透明、完工保固，基隆・台北・新北・桃園免費到府估價。
        </Typography>

        <Box
          className="hero-actions"
          sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mb: 6 }}
        >
          {/* 電話已在導覽列（手機在底部撥號列），這裡不重複放號碼 */}
          <Button
            component="a"
            href="#contact"
            variant="contained"
            size="large"
            startIcon={<EventAvailableIcon aria-hidden />}
            sx={{
              backgroundColor: C.sandLight,
              color: C.ink,
              "&:hover": { backgroundColor: "#F1D3AE" },
            }}
          >
            預約免費估價
          </Button>
          <Button
            component="a"
            href="#works"
            variant="outlined"
            size="large"
            endIcon={<ArrowDownwardIcon aria-hidden />}
            sx={{
              color: C.cream,
              borderColor: C.lineOnDark,
              "&:hover": {
                borderColor: C.cream,
                backgroundColor: "rgba(250,247,244,0.06)",
              },
            }}
          >
            看施工案例
          </Button>
        </Box>

        <Box
          component="dl"
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, auto)",
            justifyContent: "start",
            columnGap: { xs: 3, sm: 5 },
            m: 0,
          }}
        >
          {HERO_STATS.map((s) => (
            <Box
              key={s.label}
              sx={{ display: "flex", flexDirection: "column-reverse" }}
            >
              <Typography
                component="dt"
                sx={{ color: C.mutedOnDark, fontSize: "0.88rem" }}
              >
                {s.label}
              </Typography>
              <Typography
                component="dd"
                sx={{
                  m: 0,
                  fontFamily: '"Noto Serif TC", serif',
                  fontWeight: 700,
                  fontSize: { xs: "1.9rem", md: "2.3rem" },
                  lineHeight: 1.2,
                  color: C.cream,
                }}
              >
                {s.value}
                {s.unit}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        component="figure"
        sx={{
          position: "relative",
          m: 0,
          width: "100%",
          maxWidth: { md: 500 },
          justifySelf: { md: "end" },
        }}
      >
        <Box
          component="img"
          src="/hero.webp"
          width={1024}
          height={1365}
          alt="飛翔泥水匠完工的浴室翻修：淺色磁磚牆面與地面、淋浴拉門、免治馬桶與浴櫃"
          fetchPriority="high"
          sx={{
            display: "block",
            width: "100%",
            height: { xs: 420, sm: 520, md: "clamp(440px, 100svh - 200px, 720px)" },
            objectFit: "cover",
            borderRadius: { xs: "28px", md: "36px" },
            boxShadow: "0 40px 80px -30px rgba(0,0,0,0.6)",
          }}
        />
        <Box
          component="figcaption"
          sx={{
            position: "absolute",
            left: { xs: 16, md: -32 },
            bottom: { xs: 16, md: 40 },
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            px: 2.25,
            py: 1.75,
            borderRadius: "18px",
            backgroundColor: "rgba(248,242,234,0.94)",
            color: C.ink,
            backdropFilter: "blur(10px)",
            boxShadow: "0 18px 40px -18px rgba(42,29,20,0.4)",
          }}
        >
          <Box
            aria-hidden
            sx={{
              display: "grid",
              placeItems: "center",
              width: 40,
              height: 40,
              borderRadius: "12px",
              backgroundColor: C.paper,
              color: C.clay,
            }}
          >
            <VerifiedIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
              完工保固・報價透明
            </Typography>
            <Typography sx={{ color: C.muted, fontSize: "0.82rem" }}>
              浴室翻修完工實拍
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  </Box>
);

export default Hero;
