import { Box, Container, Typography } from "@mui/material";
import React from "react";

// 頁面上看得到的 FAQ 與 FAQPage 結構化資料共用同一份內容，避免兩邊不一致。
export const FAQ_ITEMS = [
  {
    q: "泥作改修需要多久？",
    a: "一般小型泥作修繕 1–3 天，廁所磁磚改修約 3–5 天，大型室內改修視工程規模 1–2 週，我們會在估價時提供明確工期。",
  },
  {
    q: "飛翔泥水匠服務哪些地區？",
    a: "服務範圍涵蓋基隆市、台北市（含內湖、南港）、新北市（含汐止）、桃園市，北北基桃全區皆可出工，歡迎來電確認。",
  },
  {
    q: "磁磚改修可以免費估價嗎？",
    a: "是的，我們提供免費現場估價服務，請來電或填寫聯絡表單，我們將安排師傅到府評估，報價透明無隱藏費用。",
  },
  {
    q: "水泥改修施工後有保固嗎？",
    a: "飛翔泥水匠提供完工保固服務，施工後如有品質問題我們負責處理，讓您放心使用。",
  },
  {
    q: "廁所改修費用大概多少？",
    a: "廁所改修費用依坪數、磁磚材料及工程項目而異，建議聯絡我們安排免費估價，提供最精確的報價。",
  },
  {
    q: "老屋翻修適合找飛翔泥水匠嗎？",
    a: "非常適合，飛翔泥水匠擅長老屋翻修，包括老舊磁磚更換、水泥牆面修復、防水整治，20年+老屋改修經驗，基隆、台北、新北、桃園均有豐富案例。",
  },
];

const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
}).replace(/</g, "\\u003c");

const Faq: React.FC = () => (
  <Box
    id="faq"
    component="section"
    sx={{ py: { xs: 8, md: 12 }, backgroundColor: "#FAF7F4" }}
  >
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: faqJsonLd }}
    />
    <Container maxWidth="md">
      <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
        <Typography
          sx={{
            color: "#C4956A",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            mb: 1.5,
          }}
        >
          FAQ
        </Typography>
        <Typography
          variant="h2"
          sx={{
            color: "#3D2B1F",
            fontSize: { xs: "1.9rem", md: "2.6rem" },
            fontWeight: 700,
            mb: 2,
          }}
        >
          常見問題
        </Typography>
        <Box
          sx={{
            width: 60,
            height: 4,
            background: "linear-gradient(90deg, #7B5035, #C4956A)",
            borderRadius: 2,
            mx: "auto",
          }}
        />
      </Box>

      <Box
        component="dl"
        sx={{ m: 0, display: "flex", flexDirection: "column", gap: 2 }}
      >
        {FAQ_ITEMS.map(({ q, a }) => (
          <Box
            key={q}
            sx={{
              backgroundColor: "#fff",
              borderLeft: "4px solid #C4956A",
              borderRadius: 2,
              px: { xs: 2.5, md: 3.5 },
              py: { xs: 2, md: 2.5 },
              boxShadow: "0 2px 12px rgba(61,43,31,0.06)",
            }}
          >
            <Typography
              component="dt"
              sx={{
                color: "#3D2B1F",
                fontWeight: 700,
                fontSize: { xs: "1rem", md: "1.08rem" },
                mb: 1,
              }}
            >
              {q}
            </Typography>
            <Typography
              component="dd"
              sx={{ m: 0, color: "#5A4A3F", lineHeight: 1.9 }}
            >
              {a}
            </Typography>
          </Box>
        ))}
      </Box>
    </Container>
  </Box>
);

export default Faq;
