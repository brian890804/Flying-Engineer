import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { animated, useTrail } from "@react-spring/web";
import { SERVICES as SERVICE_DATA } from "../data/services";
import React, { useEffect, useRef, useState } from "react";

const SERVICES = SERVICE_DATA.map((s) => ({
  ...s,
  icon: <s.Icon sx={{ fontSize: 44 }} />,
}));

const Services: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const openModal = (index: number) => setOpenIndex(index);
  const closeModal = () => setOpenIndex(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const trail = useTrail(SERVICES.length, {
    opacity: inView ? 1 : 0,
    transform: inView
      ? "translateY(0px) scale(1)"
      : "translateY(48px) scale(0.96)",
    config: { tension: 260, friction: 62 },
  });

  return (
    <Box
      id="services"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#F6F5F2",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(196,149,106,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg">
        {/* Section header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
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
            Our Services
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
            專業服務項目
          </Typography>
          <Box
            sx={{
              width: 60,
              height: 4,
              backgroundColor: "#C4956A",
              borderRadius: 2,
              mx: "auto",
              mb: 2,
            }}
          />
          <Typography
            sx={{
              color: "#6B4A36",
              maxWidth: 560,
              mx: "auto",
              lineHeight: 1.8,
              fontSize: "1rem",
            }}
          >
            泥作改修・水泥改修・磁磚改修・廁所改修・防水工程，飛翔泥水匠提供基隆・台北・新北・桃園全方位泥作修繕解決方案。
          </Typography>
        </Box>

        {/* Service cards */}
        <Box
          ref={ref}
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 3, md: 3 },
          }}
        >
          {trail.map((style, index) => {
            const service = SERVICES[index];
            return (
              <animated.div
                key={service.title}
                style={{ ...style, height: "100%" }}
              >
                <Card
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    minHeight: { xs: 360, md: 360 },
                    borderRadius: 3,
                    overflow: "hidden",
                    cursor: "default",
                    border: "1px solid rgba(123,80,53,0.08)",
                    "&:hover .service-icon-wrapper": {
                      backgroundColor: "#7B5035",
                      transform: "scale(1.08)",
                      "& svg": { color: "#F6F5F2" },
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: { xs: 5, md: 4 },
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      justifyContent: "space-between",
                    }}
                  >
                    <Box
                      className="service-icon-wrapper"
                      sx={{
                        width: 72,
                        height: 72,
                        borderRadius: 2,
                        backgroundColor: "rgba(196,149,106,0.08)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2.5,
                        transition: "all 0.35s ease",
                        "& svg": {
                          color: "#7B5035",
                          transition: "color 0.35s ease",
                        },
                      }}
                    >
                      {service.icon}
                    </Box>
                    <Typography
                      variant="h3"
                      sx={{
                        color: "#3D2B1F",
                        fontWeight: 700,
                        mb: 1.5,
                        fontSize: "1.15rem",
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#6B4A36",
                        lineHeight: 1.8,
                        fontSize: "0.92rem",
                      }}
                    >
                      {service.description}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        mt: "auto",
                        backgroundColor: "#7B5035",
                        color: "#F6F5F2",
                        "&:hover": { backgroundColor: "#5e3f2f" },
                        textTransform: "none",
                        width: { xs: "100%", md: "auto" },
                        alignSelf: { xs: "stretch", md: "flex-start" },
                      }}
                      onClick={() => openModal(index)}
                    >
                      查看主要施工項目
                    </Button>
                  </CardContent>
                </Card>
              </animated.div>
            );
          })}
        </Box>
        <Dialog
          open={openIndex !== null}
          onClose={closeModal}
          fullWidth
          maxWidth="sm"
          PaperProps={{
            sx: { bgcolor: "#EFE3DA", borderRadius: 2, boxShadow: 6 },
          }}
        >
          {openIndex !== null && (
            <>
              <DialogTitle
                sx={{
                  bgcolor: "#E8D0C2",
                  color: "#3D2B1F",
                  borderBottom: "1px solid rgba(0,0,0,0.08)",
                  pt: 2,
                  pb: 2,
                }}
              >
                {SERVICES[openIndex].title}
              </DialogTitle>
              <DialogContent dividers sx={{ bgcolor: "#F5E7DF" }}>
                <Typography sx={{ mb: 2, color: "#4B2E1F" }}>
                  {SERVICES[openIndex].description}
                </Typography>
                {SERVICES[openIndex].steps && (
                  <>
                    {SERVICES[openIndex].steps.map((s: string, i: number) => {
                      const parts = s.split("：");
                      const title = parts[0];
                      const detail = parts.slice(1).join("：");
                      return (
                        <Accordion
                          key={i}
                          sx={{
                            bgcolor: "#EAD3C6",
                            borderRadius: 1,
                            mb: 1,
                            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.02)",
                          }}
                        >
                          <AccordionSummary
                            expandIcon={
                              <ExpandMoreIcon sx={{ color: "#4B2E1F" }} />
                            }
                            sx={{ py: 0 }}
                          >
                            <Typography
                              sx={{ fontSize: "0.95rem", color: "#4B2E1F" }}
                            >{`${i + 1}. ${title}`}</Typography>
                          </AccordionSummary>
                          <AccordionDetails sx={{ pt: 0, pb: 1 }}>
                            <Typography sx={{ color: "#4B2E1F" }}>
                              {detail || s}
                            </Typography>
                          </AccordionDetails>
                        </Accordion>
                      );
                    })}
                  </>
                )}
                {SERVICES[openIndex].note && (
                  <Typography sx={{ mt: 2, color: "#6B4A36" }}>
                    {SERVICES[openIndex].note}
                  </Typography>
                )}
              </DialogContent>
              <DialogActions>
                <Button onClick={closeModal} sx={{ color: "#7B5035" }}>
                  關閉
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default Services;
