import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Box, Typography } from "@mui/material";
import React from "react";
import aboutImg from "../../assets/about/about.jpg";
import { STATS, VALUES } from "../../data/site";
import { C, SERIF } from "../theme";
import { Section, SectionHeading } from "../ui";

const About: React.FC = () => (
  <Section id="about" labelId="about-title">
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" },
        gap: { xs: 5, md: 9 },
        alignItems: "center",
      }}
    >
      <Box component="figure" className="v2-reveal" sx={{ m: 0, position: "relative" }}>
        <Box
          component="img"
          src={aboutImg}
          width={1270}
          height={1289}
          loading="lazy"
          alt="飛翔泥水匠專業泥作改修施工現場，基隆泥作工程強化作業"
          sx={{
            display: "block",
            width: "100%",
            height: "auto",
            borderRadius: "32px",
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            right: { xs: 16, md: -24 },
            top: { xs: 16, md: 32 },
            px: 2.5,
            py: 2,
            borderRadius: "20px",
            backgroundColor: C.ink,
            color: C.cream,
            textAlign: "center",
            boxShadow: "0 18px 40px -18px rgba(42,29,20,0.6)",
          }}
        >
          <Typography sx={{ fontFamily: SERIF, fontWeight: 900, fontSize: "2rem", lineHeight: 1.1 }}>
            三代
          </Typography>
          <Typography sx={{ color: C.sandLight, fontSize: "0.85rem", fontWeight: 700 }}>
            傳承匠心工法
          </Typography>
        </Box>
      </Box>

      <Box>
        <SectionHeading
          id="about-title"
          eyebrow="About Us"
          title="深耕北北基桃，用雙手築起您對家的嚮往"
        />
        <Typography sx={{ color: C.muted, lineHeight: 1.95, mb: 2, mt: { md: -3 } }}>
          飛翔泥水匠深耕超過二十年，傳承三代匠心工法。我們專精於泥作修繕、磁磚鋪設及室內翻修工程；團隊每一位師父皆擁有深厚的實務經驗，始終堅持以「修繕自家」的誠心與標準，精雕細琢每一處，確保品質經得起時間考驗。
        </Typography>
        <Typography sx={{ color: C.muted, lineHeight: 1.95, mb: 4 }}>
          服務範圍涵蓋基隆市、台北市、新北市、桃園市，無論是老屋翻修、浴室改修、廚房磁磚更換，或是外牆防水處理，飛翔泥水匠都能提供專業且值得信賴的解決方案。
        </Typography>

        <Box
          component="ul"
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
            gap: 2,
          }}
        >
          {VALUES.map((v) => (
            <Box component="li" key={v.title} sx={{ display: "flex", gap: 1.5 }}>
              <CheckCircleIcon aria-hidden sx={{ color: C.clay, mt: "2px" }} />
              <Box>
                <Typography sx={{ fontWeight: 700 }}>{v.title}</Typography>
                <Typography sx={{ color: C.muted, fontSize: "0.92rem", lineHeight: 1.7 }}>
                  {v.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>

    <Box
      component="dl"
      sx={{
        m: 0,
        mt: { xs: 7, md: 10 },
        display: "grid",
        gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
        borderTop: `1px solid ${C.line}`,
      }}
    >
      {STATS.map((s, i) => (
        <Box
          key={s.label}
          sx={{
            display: "flex",
            flexDirection: "column-reverse",
            py: { xs: 3, md: 4 },
            px: { md: 3 },
            borderLeft: { md: i === 0 ? "none" : `1px solid ${C.line}` },
          }}
        >
          <Typography component="dt" sx={{ color: C.muted, fontSize: "0.92rem" }}>
            {s.label}
          </Typography>
          <Typography
            component="dd"
            sx={{
              m: 0,
              fontFamily: SERIF,
              fontWeight: 900,
              fontSize: { xs: "2.4rem", md: "3.2rem" },
              lineHeight: 1.15,
              color: C.ink,
            }}
          >
            {s.value}
            <Box component="span" sx={{ color: C.clay }}>
              {s.unit}
            </Box>
          </Typography>
        </Box>
      ))}
    </Box>
  </Section>
);

export default About;
