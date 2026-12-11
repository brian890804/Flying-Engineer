import { Box, Container, Typography } from "@mui/material";
import React from "react";
import { FAQ_ITEMS, faqJsonLd } from "../data/faq";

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
