// 商家基本資料（V1、V2 共用）
import FacebookIcon from "@mui/icons-material/Facebook";
import GoogleIcon from "@mui/icons-material/Google";
import InstagramIcon from "@mui/icons-material/Instagram";
import ThreadsIcon from "./ThreadsIcon";

export const PHONE_DISPLAY = "0978-919-652";
export const PHONE_TEL = "tel:0978919652";

export const HOURS = [
  { day: "週一至週五", time: "08:00 – 18:00" },
  { day: "週六", time: "08:00 – 17:00" },
  { day: "週日、國定假日", time: "預約制" },
];

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/p/%E6%B3%A5%E4%BD%9C-%E6%9A%90%E7%BF%94%E9%A3%9B%E7%BF%94%E6%B3%A5%E6%B0%B4%E5%8C%A0-61560625242556/",
    Icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/c0978919652/",
    Icon: InstagramIcon,
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@c0978919652",
    Icon: ThreadsIcon,
  },
  {
    label: "Google 商家",
    href: "https://share.google/qdDmtyUFBvFoPcyNG",
    Icon: GoogleIcon,
  },
];

export const STATS = [
  { value: 20, unit: "+", label: "年專業經驗" },
  { value: 500, unit: "+", label: "完工案例" },
  { value: 4, unit: "", label: "服務縣市" },
  { value: 98, unit: "%", label: "客戶滿意度" },
];

export const VALUES = [
  { title: "精工細作", desc: "每道工序嚴格把關，確保施工品質達到最高標準。" },
  { title: "誠信透明", desc: "明確報價、如實說明，讓您放心委託。" },
  { title: "準時完工", desc: "依約履行工程進度，尊重客戶時間。" },
  { title: "售後保固", desc: "工程完工後提供保固服務，問題不擔心。" },
];

export const PROCESS = [
  { title: "免費現場評估", desc: "師傅到府查看現況，找出問題根源。" },
  { title: "書面報價說明", desc: "工項、材料、費用逐項列清楚，沒有隱藏費用。" },
  { title: "確認工期排程", desc: "說明施工天數與每日進度，安排好再開工。" },
  { title: "專業施作", desc: "做好防塵保護，每道工序確實到位。" },
  { title: "完工驗收・保固", desc: "陪同驗收、清潔還原，完工後提供保固。" },
];

export const AREAS = [
  {
    city: "基隆市",
    href: "/keelung/",
    districts: "中正・信義・仁愛・中山・安樂・暖暖・七堵",
  },
  {
    city: "台北市",
    href: "/taipei/",
    districts: "內湖・南港・士林・北投・松山・信義・大安・中山等全區",
  },
  {
    city: "新北市",
    href: "/newtaipei/",
    districts: "汐止・蘆洲・板橋・中和・永和・新店・三重・新莊等",
  },
  {
    city: "桃園市",
    href: "/taoyuan/",
    districts: "桃園・中壢・龜山等，歡迎來電確認",
  },
];
