import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  IconButton,
  Typography,
} from "@mui/material";
import React, { useMemo, useState } from "react";
import {
  GALLERY_IMAGES,
  galleryUrlMap,
  type GalleryItem,
} from "../data/gallery";
import { C } from "../theme";
import { Section, SectionHeading, SrOnly, srOnly } from "../ui";

const FILTERS = ["全部", "新北", "台北", "基隆"] as const;
type Filter = (typeof FILTERS)[number];

// 先下載並解碼施工過程大圖，Dialog 打開時圖片已是最終尺寸，不會從 0 撐開
const preload = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () =>
      img.decode ? img.decode().then(resolve, resolve) : resolve();
    img.onerror = () => resolve();
    img.src = src;
  });

const Works: React.FC = () => {
  const [filter, setFilter] = useState<Filter>("全部");
  const [loading, setLoading] = useState<string | null>(null);
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [open, setOpen] = useState(false);

  const items = useMemo(
    () =>
      filter === "全部"
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((g) => g.city === filter),
    [filter],
  );

  const openDetail = async (item: GalleryItem) => {
    if (loading) return;
    setLoading(item.src);
    await preload(galleryUrlMap[item.detailSrc]);
    setLoading(null);
    setActive(item);
    setOpen(true);
  };

  return (
    <Section id="works" labelId="works-title">
      {/* 舊版網址錨點 /#gallery 相容 */}
      <Box id="gallery" aria-hidden sx={{ scrollMarginTop: 72 }} />
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 3,
          mb: { xs: 4, md: 6 },
        }}
      >
        <Box sx={{ "& > div": { mb: 0 } }}>
          <SectionHeading
            id="works-title"
            eyebrow="Our Works"
            title="精選施工案例"
            lead="案例皆為實際施工照片。按「看施工過程」可以看到打底、防水到貼磚的過程。"
          />
        </Box>

        <Box
          role="group"
          aria-label="依地區篩選案例"
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            p: 0.75,
            borderRadius: 999,
            backgroundColor: C.paper,
          }}
        >
          {FILTERS.map((f) => {
            const count =
              f === "全部"
                ? GALLERY_IMAGES.length
                : GALLERY_IMAGES.filter((g) => g.city === f).length;
            const selected = filter === f;
            return (
              <Box
                key={f}
                component="button"
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f)}
                sx={{
                  minHeight: 44,
                  px: 2,
                  border: 0,
                  borderRadius: 999,
                  cursor: "pointer",
                  font: "inherit",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  color: selected ? C.cream : C.muted,
                  backgroundColor: selected ? C.ink : "transparent",
                  transition: "background-color 0.2s, color 0.2s",
                  "&:hover": { color: selected ? C.cream : C.ink },
                }}
              >
                {f}
                <Box
                  component="span"
                  sx={{ ml: 0.75, opacity: 0.7, fontWeight: 500 }}
                >
                  {count}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* 篩選後告訴螢幕閱讀器目前顯示幾個案例 */}
      <Box aria-live="polite" sx={srOnly}>
        {filter === "全部"
          ? ""
          : `顯示${filter}的 ${items.length} 個案例`}
      </Box>

      {/* 瀑布流：CSS columns，照片依原始比例顯示、不裁切 */}
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          columnCount: { xs: 1, sm: 2, md: 3 },
          columnGap: { xs: "20px", md: "28px" },
        }}
      >
        {items.map((item) => (
          <Box
            component="li"
            key={item.src}
            sx={{ breakInside: "avoid", mb: { xs: "20px", md: "28px" } }}
          >
            {/* 進場動畫加在內層：加在 li 上會讓瀏覽器分欄失衡（第三欄空掉） */}
            <Box
              component="figure"
              className="fe-reveal"
              sx={{
                m: 0,
                borderRadius: "24px",
                overflow: "hidden",
                backgroundColor: C.card,
                border: `1px solid ${C.line}`,
                transition: "box-shadow 0.3s ease, transform 0.3s ease",
                "&:hover": {
                  boxShadow: "0 24px 50px -28px rgba(42,29,20,0.45)",
                },
                "&:hover img": { transform: "scale(1.04)" },
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  backgroundColor: C.paper,
                }}
              >
                <Box
                  component="img"
                  src={galleryUrlMap[item.src]}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    transition: "transform 0.6s ease",
                  }}
                />
                <Box
                  aria-hidden
                  sx={{
                    position: "absolute",
                    left: 12,
                    top: 12,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 999,
                    backgroundColor: "rgba(42,29,20,0.72)",
                    backdropFilter: "blur(6px)",
                    color: C.cream,
                    fontSize: "0.8rem",
                    fontWeight: 700,
                  }}
                >
                  <LocationOnIcon sx={{ fontSize: 16 }} />
                  {item.location}
                </Box>
              </Box>

              <Box component="figcaption" sx={{ p: { xs: 2.5, md: 3 } }}>
                <Typography
                  sx={{
                    color: C.clay,
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    letterSpacing: "0.06em",
                    mb: 0.75,
                  }}
                >
                  <SrOnly>施工項目：</SrOnly>
                  {item.category}
                </Typography>
                <Typography
                  component="h3"
                  sx={{ fontWeight: 700, fontSize: "1.08rem", mb: 2 }}
                >
                  <SrOnly>{item.location}，</SrOnly>
                  {item.caption}
                </Typography>
                <Button
                  onClick={() => openDetail(item)}
                  // 不用 disabled：停用的按鈕會讓鍵盤焦點掉到頁首，關閉後也回不來
                  aria-busy={loading === item.src}
                  aria-haspopup="dialog"
                  aria-label={`看施工過程：${item.location}${item.caption}`}
                  startIcon={
                    loading === item.src ? (
                      <CircularProgress size={16} sx={{ color: "inherit" }} />
                    ) : (
                      <ZoomInIcon aria-hidden />
                    )
                  }
                  sx={{
                    minHeight: 44,
                    px: 2,
                    color: C.ink,
                    backgroundColor: C.paper,
                    "&:hover": { backgroundColor: C.paperHover },
                  }}
                >
                  {loading === item.src ? "載入中…" : "看施工過程"}
                </Button>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth={false}
        aria-labelledby="works-dialog-title"
        slotProps={{
          transition: { onExited: () => setActive(null) },
          paper: {
            sx: {
              m: 2,
              borderRadius: "24px",
              overflow: "hidden",
              backgroundColor: C.ink,
              color: C.cream,
              maxHeight: "calc(100% - 32px)",
            },
          },
        }}
      >
        {active && (
          <>
            <IconButton
              onClick={() => setOpen(false)}
              aria-label="關閉施工過程照片"
              sx={{
                position: "absolute",
                top: 10,
                right: 10,
                zIndex: 1,
                color: C.cream,
                backgroundColor: "rgba(42,29,20,0.65)",
                "&:hover": { backgroundColor: C.clay },
              }}
            >
              <CloseIcon />
            </IconButton>
            <Box
              component="img"
              src={galleryUrlMap[active.detailSrc]}
              alt={`${active.location}${active.caption}的施工過程照片，包含${active.category}等工序`}
              width={960}
              height={1706}
              sx={{
                display: "block",
                width: "auto",
                height: "auto",
                maxWidth: "min(92vw, 560px)",
                maxHeight: "calc(100vh - 160px)",
                mx: "auto",
              }}
            />
            <Box sx={{ px: 3, py: 2 }}>
              <Typography
                id="works-dialog-title"
                component="h2"
                sx={{ fontWeight: 700, fontSize: "1.05rem" }}
              >
                {active.location}・{active.caption}
              </Typography>
              <Typography sx={{ color: C.sandLight, fontSize: "0.88rem" }}>
                {active.category}
              </Typography>
            </Box>
          </>
        )}
      </Dialog>
    </Section>
  );
};

export default Works;
