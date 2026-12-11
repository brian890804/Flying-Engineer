import { Box, Typography } from "@mui/material";
import React from "react";
import { PROCESS } from "../../data/site";
import { C } from "../theme";
import { Section, SectionHeading } from "../ui";

const Process: React.FC = () => (
  <Section id="process" labelId="process-title" dark>
    <SectionHeading
      id="process-title"
      dark
      eyebrow="Process"
      title="施工流程，每一步都說清楚"
      lead="從到府估價到完工保固，開工前就讓你知道要做什麼、花多少、做多久。"
    />
    <Box
      component="ol"
      sx={{
        listStyle: "none",
        m: 0,
        p: 0,
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)" },
        gap: { xs: 2, md: 2.5 },
      }}
    >
      {PROCESS.map((p, i) => (
        <Box
          component="li"
          key={p.title}
          className="v2-reveal"
          sx={{
            p: 3,
            borderRadius: "24px",
            border: `1px solid ${C.lineOnDark}`,
            backgroundColor: "rgba(250,247,244,0.04)",
          }}
        >
          <Typography
            aria-hidden
            sx={{
              fontFamily: '"Noto Serif TC", serif',
              fontWeight: 900,
              fontSize: "2.2rem",
              lineHeight: 1,
              color: C.sandLight,
              mb: 2.5,
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </Typography>
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.1rem", mb: 1 }}>
            {p.title}
          </Typography>
          <Typography sx={{ color: C.mutedOnDark, lineHeight: 1.8, fontSize: "0.95rem" }}>
            {p.desc}
          </Typography>
        </Box>
      ))}
    </Box>
  </Section>
);

export default Process;
