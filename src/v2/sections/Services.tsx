import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import PhoneIcon from "@mui/icons-material/Phone";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React, { useState } from "react";
import { SERVICES } from "../../data/services";
import { PHONE_DISPLAY, PHONE_TEL } from "../../data/site";
import theme, { C, SERIF } from "../theme";
import { Section, SectionHeading } from "../ui";

const Services: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const service = SERVICES[shown];

  return (
    <Section id="services" labelId="services-title" bg={C.paper}>
      <SectionHeading
        id="services-title"
        eyebrow="Services"
        title={
          <>
            從打底到貼磚，
            <br />
            每道工序都做到位
          </>
        }
        lead="泥作的品質藏在看不到的地方：基底、滿漿率、洩水坡度與收邊。點開各項服務，可以看到我們實際的施工步驟。"
      />

      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {SERVICES.map((s, i) => {
          const featured = i === 0;
          return (
            <Box
              component="li"
              key={s.title}
              className="v2-reveal"
              sx={{ gridColumn: featured ? { sm: "span 2" } : undefined }}
            >
              <Box
                component="article"
                aria-labelledby={`service-${i}`}
                className={featured ? "v2-dark" : undefined}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  p: { xs: 3, md: featured ? 5 : 4 },
                  borderRadius: "28px",
                  backgroundColor: featured ? C.ink : C.card,
                  color: featured ? C.cream : C.ink,
                  border: featured ? "none" : `1px solid ${C.line}`,
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 24px 48px -30px rgba(42,29,20,0.5)",
                  },
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 56,
                    height: 56,
                    mb: 3,
                    borderRadius: "16px",
                    backgroundColor: featured ? "rgba(232,196,154,0.14)" : C.paper,
                    color: featured ? C.sandLight : C.clay,
                  }}
                >
                  <s.Icon />
                </Box>
                <Typography
                  component="h3"
                  id={`service-${i}`}
                  sx={{
                    fontFamily: featured ? SERIF : undefined,
                    fontWeight: 700,
                    fontSize: featured ? { xs: "1.5rem", md: "2rem" } : "1.25rem",
                    mb: 1.5,
                  }}
                >
                  {s.title}
                </Typography>
                <Typography
                  sx={{
                    color: featured ? C.mutedOnDark : C.muted,
                    lineHeight: 1.85,
                    mb: 3,
                    maxWidth: featured ? 560 : undefined,
                    fontSize: featured ? "1.05rem" : "0.97rem",
                  }}
                >
                  {s.description}
                </Typography>
                <Button
                  onClick={() => {
                    setShown(i);
                    setOpenIndex(i);
                  }}
                  aria-haspopup="dialog"
                  aria-label={`看${s.title}的施工步驟`}
                  endIcon={<ArrowForwardIcon aria-hidden />}
                  sx={{
                    mt: "auto",
                    alignSelf: "flex-start",
                    px: 0,
                    minHeight: 44,
                    color: featured ? C.sandLight : C.clay,
                    "&:hover": { backgroundColor: "transparent", textDecoration: "underline" },
                  }}
                >
                  看施工步驟
                </Button>
              </Box>
            </Box>
          );
        })}

        {/* 最後一格：不確定要做哪種工程時的引導 */}
        <Box component="li" className="v2-reveal" sx={{ gridColumn: { md: "span 2" } }}>
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { md: "center" },
              justifyContent: "space-between",
              gap: 3,
              p: { xs: 3, md: 5 },
              borderRadius: "28px",
              background: `linear-gradient(135deg, ${C.clay} 0%, ${C.clayDark} 100%)`,
              color: C.cream,
            }}
            className="v2-dark"
          >
            <Box>
              <Typography
                component="h3"
                sx={{ fontFamily: SERIF, fontWeight: 700, fontSize: { xs: "1.4rem", md: "1.7rem" }, mb: 1 }}
              >
                不確定需要哪一種工程？
              </Typography>
              <Typography sx={{ color: C.mutedOnDark, lineHeight: 1.8 }}>
                請師傅到現場看，評估後再建議適合的工法與報價。
              </Typography>
            </Box>
            <Button
              component="a"
              href={PHONE_TEL}
              variant="contained"
              size="large"
              startIcon={<PhoneIcon aria-hidden />}
              sx={{
                flexShrink: 0,
                backgroundColor: C.cream,
                color: C.ink,
                "&:hover": { backgroundColor: "#FFFFFF" },
              }}
            >
              {PHONE_DISPLAY}
            </Button>
          </Box>
        </Box>
      </Box>

      <Dialog
        open={openIndex !== null}
        onClose={() => setOpenIndex(null)}
        fullScreen={fullScreen}
        maxWidth="sm"
        fullWidth
        scroll="paper"
        aria-labelledby="service-dialog-title"
        slotProps={{
          paper: { sx: { borderRadius: fullScreen ? 0 : "28px", backgroundColor: C.card } },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: { xs: 3, sm: 4 },
            pt: 3,
            pb: 2,
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          <Box
            aria-hidden
            sx={{
              display: "grid",
              placeItems: "center",
              width: 48,
              height: 48,
              borderRadius: "14px",
              backgroundColor: C.paper,
              color: C.clay,
              flexShrink: 0,
            }}
          >
            <service.Icon />
          </Box>
          <Typography
            id="service-dialog-title"
            component="h2"
            sx={{ fontFamily: SERIF, fontWeight: 700, fontSize: "1.5rem", flex: 1 }}
          >
            {service.title}・施工步驟
          </Typography>
          <IconButton onClick={() => setOpenIndex(null)} aria-label="關閉施工步驟" sx={{ color: C.ink }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogContent sx={{ px: { xs: 3, sm: 4 }, py: 3 }}>
          <Typography sx={{ color: C.muted, lineHeight: 1.85, mb: 3 }}>
            {service.description}
          </Typography>
          <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, counterReset: "step" }}>
            {service.steps.map((step) => {
              const [title, ...rest] = step.split("：");
              return (
                <Box
                  component="li"
                  key={step}
                  sx={{
                    counterIncrement: "step",
                    position: "relative",
                    pl: 6,
                    pb: 2.5,
                    "&::before": {
                      content: "counter(step, decimal-leading-zero)",
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: 34,
                      height: 34,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "50%",
                      backgroundColor: C.ink,
                      color: C.cream,
                      fontSize: "0.8rem",
                      fontWeight: 700,
                    },
                  }}
                >
                  <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{title}</Typography>
                  {rest.length > 0 && (
                    <Typography sx={{ color: C.muted, lineHeight: 1.8, fontSize: "0.95rem" }}>
                      {rest.join("：")}
                    </Typography>
                  )}
                </Box>
              );
            })}
          </Box>
          {service.note && (
            <Box
              component="aside"
              aria-label="師傅提醒"
              sx={{
                mt: 1,
                p: 2.5,
                borderRadius: "16px",
                backgroundColor: C.paper,
                borderLeft: `4px solid ${C.clay}`,
              }}
            >
              <Typography sx={{ fontWeight: 700, color: C.clay, mb: 0.5 }}>師傅提醒</Typography>
              <Typography sx={{ color: C.ink, lineHeight: 1.8, fontSize: "0.95rem" }}>
                {service.note}
              </Typography>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
};

export default Services;
