import AddIcon from "@mui/icons-material/Add";
import PhoneIcon from "@mui/icons-material/Phone";
import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { FAQ_ITEMS, faqJsonLd } from "../../data/faq";
import { PHONE_DISPLAY, PHONE_TEL } from "../../data/site";
import { C } from "../theme";
import { Section, SectionHeading } from "../ui";

// 用原生 <details>/<summary>：鍵盤、螢幕閱讀器原生支援展開狀態，
// 收合的答案也在 HTML 裡，爬蟲讀得到
const Faq: React.FC = () => (
  <Section id="faq" labelId="faq-title">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" },
        gap: { xs: 2, md: 8 },
        alignItems: "start",
      }}
    >
      <Box sx={{ position: { md: "sticky" }, top: { md: 110 } }}>
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="常見問題"
          lead="找不到想問的？直接打電話問師傅最快。"
        />
        <Button
          component="a"
          href={PHONE_TEL}
          variant="outlined"
          startIcon={<PhoneIcon aria-hidden />}
          sx={{ mt: { md: -3 }, mb: { xs: 2, md: 0 }, color: C.ink, borderColor: C.line, "&:hover": { borderColor: C.ink } }}
        >
          {PHONE_DISPLAY}
        </Button>
      </Box>

      <Box>
        {FAQ_ITEMS.map(({ q, a }, i) => (
          <Box
            component="details"
            key={q}
            open={i === 0}
            sx={{
              borderBottom: `1px solid ${C.line}`,
              "&[open] .faq-icon": { transform: "rotate(45deg)" },
            }}
          >
            <Box
              component="summary"
              sx={{
                listStyle: "none",
                "&::-webkit-details-marker": { display: "none" },
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                minHeight: 64,
                py: 2.5,
                cursor: "pointer",
                fontWeight: 700,
                fontSize: { xs: "1.02rem", md: "1.12rem" },
              }}
            >
              <Box component="h3" sx={{ m: 0, font: "inherit" }}>
                {q}
              </Box>
              <Box
                className="faq-icon"
                aria-hidden
                sx={{
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  backgroundColor: C.paper,
                  color: C.clay,
                  transition: "transform 0.25s ease",
                }}
              >
                <AddIcon fontSize="small" />
              </Box>
            </Box>
            <Typography sx={{ color: C.muted, lineHeight: 1.9, pb: 3, pr: { md: 6 } }}>{a}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  </Section>
);

export default Faq;
