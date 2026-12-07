// Partner brands shown on the Partner Brands page, grouped like the Solutions menu.
// Logos are the brands' own files (public/brands), used unchanged. A brand without a
// logo file yet shows its name until the file arrives.
import type { Text } from "@/content/site";

/** dark: the file is the brand's own version for dark backgrounds, so it sits on a dark tile. */
export type Brand = { name: string; site: string; logo?: string; dark?: boolean };

export const brandGroups: { title: Text; brands: Brand[] }[] = [
  {
    title: { mn: "Өргөн нэвтрүүлэг ба кино", en: "Broadcast and film" },
    brands: [
      { name: "ARRI", site: "https://www.arri.com", logo: "arri.svg" },
      { name: "Ross Video", site: "https://www.rossvideo.com", logo: "rossvideo.svg" },
      { name: "Panasonic", site: "https://connect.panasonic.com", logo: "panasonic.svg" },
      { name: "Blackmagic Design", site: "https://www.blackmagicdesign.com", logo: "blackmagic.svg", dark: true },
      { name: "Fujinon", site: "https://www.fujifilm.com" },
      { name: "AJA", site: "https://www.aja.com", logo: "aja.svg" },
      { name: "Teradek", site: "https://teradek.com" },
    ],
  },
  {
    title: { mn: "Мэргэжлийн аудио", en: "Professional audio" },
    brands: [
      { name: "Sennheiser", site: "https://www.sennheiser.com", logo: "sennheiser.svg" },
      { name: "Neumann", site: "https://www.neumann.com" },
      { name: "Mackie", site: "https://mackie.com", logo: "mackie.svg" },
      { name: "Midas", site: "https://www.midasconsoles.com" },
      { name: "Turbosound", site: "https://www.turbosound.com" },
      { name: "Tannoy", site: "https://www.tannoy.com" },
      { name: "Lab.gruppen", site: "https://www.labgruppen.com" },
      { name: "Universal Audio", site: "https://www.uaudio.com" },
      { name: "Williams AV", site: "https://www.williamsav.com" },
    ],
  },
  {
    title: { mn: "Дэлгэц, дүрс дүрслэл", en: "Visual display" },
    brands: [
      { name: "Dataton", site: "https://www.dataton.com" },
      { name: "Absen", site: "https://www.absen.com" },
      { name: "ITC", site: "" },
      { name: "DDW", site: "" },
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
      { name: "Taiden", site: "https://www.taiden.com", logo: "taiden.svg" },
      { name: "TOA", site: "https://www.toa-global.com" },
      { name: "AVer", site: "https://www.aver.com", logo: "aver.png" },
    ],
  },
];
