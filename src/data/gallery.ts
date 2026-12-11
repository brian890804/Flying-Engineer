// 施工案例（V1、V2 共用）
export interface GalleryItem {
  src: string;
  location: string;
  city: "新北" | "台北" | "基隆" | "桃園";
  caption: string;
  alt: string;
  category: string;
  detailSrc: string;
  /** 原圖尺寸，讓瀑布流在圖片載入前就保留正確高度 */
  width: number;
  height: number;
}

// 圖片檔名 → 打包後網址（只取 URL 字串，不會把圖片塞進 JS）。
// 用 import.meta.glob 而非 new URL(..., import.meta.url)，預渲染（SSR）時才會得到正確網址。
export const galleryUrlMap: Record<string, string> = {};
const _galleryUrls = import.meta.glob<string>(
  "../assets/gallery/*.{webp,jpg,jpeg,png}",
  { eager: true, import: "default" },
);
for (const p in _galleryUrls) {
  galleryUrlMap[p.replace("../assets/gallery/", "")] = _galleryUrls[p];
}

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    src: "a.jpg",
    location: "新北蘆洲",
    city: "新北",
    caption: "廚房粉光、地板硬底貼木紋磚施工案例",
    alt: "新北蘆洲廚房粉光、地板硬底貼木紋磚施工案例。",
    category: "打底、粉光、防水、貼磚",
    detailSrc: "a-progress.webp",
    width: 1477,
    height: 1108,
  },
  {
    src: "b.jpg",
    location: "新北蘆洲",
    city: "新北",
    caption: "浴室貼牆壁、地板磁磚施工案例",
    alt: "新北蘆洲浴室貼牆壁、地板磁磚施工案例。",
    category: "打底、防水、貼磚",
    detailSrc: "b-progress.webp",
    width: 1108,
    height: 1477,
  },
  {
    src: "c.jpg",
    location: "基隆深溪路",
    city: "基隆",
    caption: "地坪拆除打底粉光施工案例",
    alt: "基隆深溪路地坪拆除打底粉光施工案例。",
    category: "打底、粉光、防水、貼磚",
    detailSrc: "c-progress.webp",
    width: 1108,
    height: 1477,
  },
  {
    src: "d.jpg",
    location: "新北蘆洲",
    city: "新北",
    caption: "主浴牆壁、地板施工案例",
    alt: "新北蘆洲主浴牆壁、地板施工案例。",
    category: "拆除、防水、貼磚",
    detailSrc: "d-progress.webp",
    width: 1108,
    height: 1477,
  },
  {
    src: "e.jpg",
    location: "新北汐止",
    city: "新北",
    caption: "主浴牆壁、地板施工案例",
    alt: "新北汐止環山路主浴牆壁、地板施工案例。",
    category: "拆除、打底、防水、貼磚",
    detailSrc: "e-progress.webp",
    width: 1108,
    height: 1477,
  },
  {
    src: "f.jpg",
    location: "台北內湖",
    city: "台北",
    caption: "牆面、地板施工案例",
    alt: "內湖牆面、地板施工案例。",
    category: "拆除、打底、防水、貼磚",
    detailSrc: "f-progress.webp",
    width: 1108,
    height: 1477,
  },
  {
    src: "g.jpg",
    location: "台北士林",
    city: "台北",
    caption: "打底粉光施工案例",
    alt: "士林打底粉光施工案例。",
    category: "拆除、打底、粉光、防水、貼磚",
    detailSrc: "g-progress.webp",
    width: 1108,
    height: 1477,
  },
  {
    src: "h.jpg",
    location: "新北汐止",
    city: "新北",
    caption: "廁所牆壁、地板、貼六角磚施工案例",
    alt: "新北汐止環山路廁所牆壁、地板、貼六角磚施工案例。",
    category: "拆除、打底、粉光、防水、貼磚",
    detailSrc: "h-progress.webp",
    width: 1108,
    height: 1477,
  },
];
