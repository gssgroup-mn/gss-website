// Sennheiser Hearing showcase. To add or swap a headphone: put a white-background product shot,
// cropped square, in public/products as <image>-1600.webp and <image>-800.webp, then add a line here.
import type { Text } from "@/content/site";

export const shopUrl = "https://globalstore.mn/t/audio/headphones";

export type ShowcaseProduct = {
  id: string;
  name: string;
  type: Text;
  image: string;
};

export const sennheiserProducts: ShowcaseProduct[] = [
  {
    id: "momentum-tw5",
    name: "MOMENTUM True Wireless 5",
    type: { mn: "Утасгүй чихэвч", en: "True wireless earbuds" },
    image: "momentum-tw5",
  },
  {
    id: "accentum-plus",
    name: "ACCENTUM Plus Wireless",
    type: { mn: "Утасгүй толгойн чихэвч", en: "Wireless headphones" },
    image: "accentum-plus",
  },
  {
    id: "hd-660s2",
    name: "HD 660S2",
    type: { mn: "Аудиофил чихэвч", en: "Audiophile headphones" },
    image: "hd-660s2",
  },
];
