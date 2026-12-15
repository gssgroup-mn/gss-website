// Partner brands shown on the Partner Brands page, grouped like the Solutions menu.
// Logos are the brands' own files (public/brands), used unchanged. A brand without a
// logo file yet shows its name until the file arrives.
import type { Text } from "@/content/site";

/** dark: the file is the brand's own version for dark backgrounds, so it sits on a dark tile. */
/** ar: the logo's width / height, used to give every logo the same visual weight. */
export type Brand = { name: string; site: string; logo?: string; ar?: number; dark?: boolean };

export const brandGroups: { title: Text; brands: Brand[] }[] = [
  {
    title: { mn: "Өргөн нэвтрүүлэг ба кино", en: "Broadcast and film" },
    brands: [
      { name: "ARRI", site: "https://www.arri.com", logo: "arri.svg", ar: 3.41 },
      { name: "Ross Video", site: "https://www.rossvideo.com", logo: "rossvideo.svg", ar: 2.9 },
      { name: "Panasonic", site: "https://connect.panasonic.com", logo: "panasonic.svg", ar: 2.98 },
      { name: "Blackmagic Design", site: "https://www.blackmagicdesign.com", logo: "blackmagic.svg", ar: 2.88, dark: true },
      { name: "Fujifilm", site: "https://global.fujifilm.com/en/" },
      { name: "AJA", site: "https://www.aja.com", logo: "aja.svg", ar: 3.87 },
      { name: "Teradek", site: "https://teradek.com" },
      { name: "Anton Bauer", site: "https://www.antonbauer.com/en/" },
      { name: "Sachtler", site: "https://www.sachtler.com/en/" },
      { name: "Canare", site: "https://www.canare.co.jp/en/" },
      { name: "Libec", site: "https://www.libecsales.com/" },
      { name: "Soliton", site: "https://solitonsystems.com/low-latency-video/mobile-broadcasting/" },
      { name: "Fortinge", site: "https://fortinge.com/" },
      { name: "Dalet", site: "https://www.dalet.com/" },
      { name: "Datavideo", site: "https://datavideo.com/eu/" },
      { name: "HPE", site: "https://www.hpe.com/int/en/home.html" },
      { name: "SmallHD", site: "https://smallhd.com/" },
      { name: "mLogic", site: "https://mlogic.com/" },
      { name: "Belden", site: "https://www.belden.com/" },
      { name: "X-Pert", site: "https://x-pert.tv/" },
      { name: "Dynacore", site: "https://dynacore-battery.com/" },
      { name: "Konvision", site: "https://www.konvision.com/" },
      { name: "Tilta", site: "https://tilta.com/" },
      { name: "Hollyland", site: "https://www.hollyland.com/" },
    ],
  },
  {
    title: { mn: "Мэргэжлийн аудио", en: "Professional audio" },
    brands: [
      { name: "Sennheiser", site: "https://www.sennheiser.com", logo: "sennheiser.svg", ar: 1.33 },
      { name: "Neumann", site: "https://www.neumann.com", logo: "neumann.svg", ar: 1.01 },
      { name: "Mackie", site: "https://mackie.com", logo: "mackie.svg", ar: 7.87 },
      { name: "Midas", site: "https://www.midasconsoles.com", logo: "midas.png", ar: 5.46 },
      { name: "Turbosound", site: "https://www.turbosound.com", logo: "turbosound.png", ar: 6.8 },
      { name: "Tannoy", site: "https://www.tannoy.com", logo: "tannoy.png", ar: 4.75 },
      { name: "Lab.gruppen", site: "https://www.labgruppen.com", logo: "labgruppen.png", ar: 13.46 },
      { name: "Universal Audio", site: "https://www.uaudio.com", logo: "universalaudio.svg", ar: 1.73 },
      { name: "beyerdynamic", site: "https://global.beyerdynamic.com/studio-headphones" },
      { name: "Behringer", site: "https://www.behringer.com/" },
      { name: "Klark Teknik", site: "https://www.klarkteknik.com/" },
      { name: "Williams AV", site: "https://www.williamsav.com", logo: "williamsav.png", ar: 10.23, dark: true },
    ],
  },
  {
    title: { mn: "Дэлгэц, дүрс дүрслэл", en: "Visual display" },
    brands: [
      { name: "Dataton", site: "https://www.dataton.com" },
      { name: "Absen", site: "https://www.absen.com", logo: "absen.svg", ar: 3.03, dark: true },
      { name: "ITC", site: "" },
      { name: "DDW", site: "https://www.ddw.net", logo: "ddw.png", ar: 3.95, dark: true },
    ],
  },
  {
    title: { mn: "Гэрэлтүүлэг", en: "Lighting" },
    brands: [
      { name: "Claypaky", site: "https://www.claypaky.it" },
      { name: "Aputure", site: "https://www.aputure.com" },
    ],
  },
  {
    title: { mn: "Хурлын танхим", en: "Conference room" },
    brands: [
      { name: "Extron", site: "https://www.extron.com" },
      { name: "Taiden", site: "https://www.taiden.com", logo: "taiden.svg", ar: 4.95 },
      { name: "TOA", site: "https://www.toa-global.com" },
      { name: "AVer", site: "https://www.aver.com", logo: "aver.png", ar: 3.17 },
    ],
  },
];
