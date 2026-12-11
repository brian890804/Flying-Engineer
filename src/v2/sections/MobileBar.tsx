import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PhoneIcon from "@mui/icons-material/Phone";
import { Box, Button } from "@mui/material";
import React from "react";
import { PHONE_TEL } from "../../data/site";
import { C } from "../theme";

// 手機版固定在底部的快速聯絡列：在地服務最常見的轉換動作就是打電話
const MobileBar: React.FC = () => (
  <Box
    component="nav"
    aria-label="快速聯絡"
    sx={{
      display: { xs: "flex", md: "none" },
      position: "fixed",
      left: 12,
      right: 12,
      bottom: "calc(12px + env(safe-area-inset-bottom))",
      zIndex: 1050,
      gap: 1,
      p: 1,
      borderRadius: 999,
      backgroundColor: "rgba(237,227,214,0.92)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      boxShadow: "0 12px 32px -12px rgba(42,29,20,0.45)",
      border: `1px solid ${C.line}`,
    }}
  >
    <Button
      component="a"
      href={PHONE_TEL}
      variant="contained"
      startIcon={<PhoneIcon aria-hidden />}
      sx={{ flex: 1 }}
    >
      撥打電話
    </Button>
    <Button
      component="a"
      href="#contact"
      startIcon={<EventAvailableIcon aria-hidden />}
      sx={{ flex: 1, color: C.ink, backgroundColor: C.paper, "&:hover": { backgroundColor: C.paperHover } }}
    >
      免費估價
    </Button>
  </Box>
);

export default MobileBar;
