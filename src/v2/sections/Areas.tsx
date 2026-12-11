import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { Box, Typography } from "@mui/material";
import React from "react";
import { AREAS } from "../../data/site";
import { C, SERIF } from "../theme";
import { Section, SectionHeading } from "../ui";

const Areas: React.FC = () => (
  <Section id="areas" labelId="areas-title" bg={C.paper}>
    <SectionHeading
      id="areas-title"
      eyebrow="Service Areas"
      title="服務地區"
      lead="以基隆為據點，北北基桃都能到府服務。點選縣市，看該地區的服務內容與施工案例。"
    />
    <Box
      component="ul"
      sx={{
        listStyle: "none",
        m: 0,
        p: 0,
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
        gap: 2,
      }}
    >
      {AREAS.map((a) => (
        <Box component="li" key={a.city} className="v2-reveal">
          <Box
            component="a"
            href={a.href}
            sx={{
              display: "flex",
              flexDirection: "column",
              height: "100%",
              p: 3,
              borderRadius: "24px",
              backgroundColor: C.card,
              border: `1px solid ${C.line}`,
              color: C.ink,
              textDecoration: "none",
              transition: "transform 0.25s ease, border-color 0.25s ease",
              "&:hover": { transform: "translateY(-3px)", borderColor: C.clay },
              "&:hover .arrow": { transform: "translate(2px,-2px)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
              <Typography component="h3" sx={{ fontFamily: SERIF, fontWeight: 700, fontSize: "1.5rem" }}>
                {a.city}
              </Typography>
              <ArrowOutwardIcon
                className="arrow"
                aria-hidden
                sx={{ color: C.clay, transition: "transform 0.25s ease" }}
              />
            </Box>
            <Typography sx={{ color: C.muted, fontSize: "0.92rem", lineHeight: 1.8 }}>
              {a.districts}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  </Section>
);

export default Areas;
