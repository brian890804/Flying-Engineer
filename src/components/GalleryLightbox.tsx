import CloseIcon from "@mui/icons-material/Close";
import {
  Backdrop,
  Box,
  Fade,
  IconButton,
  Modal,
  Typography,
} from "@mui/material";
import React from "react";

interface GalleryImageItem {
  src: string;
  caption: string;
  category: string;
}

interface GalleryLightboxProps {
  image: GalleryImageItem;
  open: boolean;
  onClose: () => void;
  /** 淡出動畫結束後才通知父層卸載，避免關閉時畫面瞬間消失 */
  onExited: () => void;
}

const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  image,
  open,
  onClose,
  onExited,
}) => {
  const displaySrc =
    image.src && image.src.includes("w=800")
      ? image.src.replace("w=800", "w=1200")
      : image.src;

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{ backdrop: { timeout: 300 } }}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Fade in={open} timeout={300} onExited={onExited}>
        <Box
          sx={{
            position: "relative",
            maxWidth: "90vw",
            maxHeight: "90vh",
            outline: "none",
          }}
        >
          <IconButton
            onClick={onClose}
            sx={{
              position: "absolute",
              top: -16,
              right: -16,
              backgroundColor: "#3D2B1F",
              color: "#FAF7F4",
              zIndex: 1,
              "&:hover": { backgroundColor: "#7B5035" },
            }}
          >
            <CloseIcon />
          </IconButton>

          <Box>
            <Box
              component="img"
              src={displaySrc}
              alt={image.caption}
              sx={{
                maxWidth: "90vw",
                maxHeight: "80vh",
                objectFit: "contain",
                borderRadius: "10px 10px 0 0",
                display: "block",
                justifySelf: "center",
              }}
              // 父層已預先下載並解碼，這裡直接顯示
              decoding="sync"
            />
            <Box
              sx={{
                backgroundColor: "#3D2B1F",
                borderRadius: "0 0 8px 8px",
                px: 3,
                py: 1.5,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography sx={{ color: "#FAF7F4", fontWeight: 600 }}>
                {image.caption}
              </Typography>
              <Typography
                sx={{
                  color: "#C4956A",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                }}
              >
                {image.category}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

export default GalleryLightbox;
