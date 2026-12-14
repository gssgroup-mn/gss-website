// Home page slider. One entry per slide; the first slide's title is the page's <h1>.
// image: a file in public/products named <image>-1600.webp and <image>-800.webp (square,
// white background). Leave it out and the slide shows text only.
// href: a site path (["contact"]) or a full https:// address (opens in a new tab).
import type { Text } from "@/content/site";

export type HeroSlide = {
  id: string;
  eyebrow?: Text;
  title: Text;
  lead: Text;
  cta: { label: Text; href: string[] | string };
  image?: string;
  imageAlt?: string;
  /** A wide, short product (rack unit): the image runs full width under the text. */
  wide?: boolean;
  /**
   * A finished banner with its own lettering (public/products/<banner>-2560.webp and -1280.webp).
   * It fills the slide edge to edge; title and lead are kept for screen readers and search only,
   * and the button sits under the banner's lettering.
   */
  banner?: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "company",
    title: {
      mn: "Мэргэжлийн дуу, дүрсний системийн цогц шийдэл",
      en: "Professional audio-visual systems — from design to service",
    },
    lead: {
      mn: "Бид мэргэжлийн дуу, дүрсний системийг төлөвлөлтөөс эхлэн тоног төхөөрөмжийн сонголт, нийлүүлэлт, суурилуулалт, ашиглалт, засвар үйлчилгээ хүртэл цогцоор нь шийднэ.",
      en: "We specify, supply and install systems for studios, stages, meeting rooms and displays.",
    },
    cta: { label: { mn: "Үнийн санал авах", en: "Request a quote" }, href: ["contact"] },
  },
  {
    id: "momentum-5",
    eyebrow: { mn: "Шинэ · Sennheiser", en: "New · Sennheiser" },
    title: { mn: "MOMENTUM 5 Wireless", en: "MOMENTUM 5 Wireless" },
    lead: {
      mn: "Sennheiser-ийн шинэ үеийн флагман чихэвч: 8 микрофонтой шинэ дуу намсгагч (ANC), нэг цэнэглэлтээр 57 хүртэл цаг, хэрэглэгч өөрөө сольж болох батарей.",
      en: "Sennheiser's new flagship: all-new 8-microphone noise cancelling, up to 57 hours per charge and a user-replaceable battery.",
    },
    cta: { label: { mn: "Онлайн дэлгүүрээс үзэх", en: "Shop now" }, href: "https://globalstore.mn/t/audio/headphones" },
    banner: "m5-banner",
    imageAlt: "Sennheiser MOMENTUM 5 Wireless — optimized for Dolby Atmos",
  },
  {
    id: "blackmagic-switch-820",
    eyebrow: { mn: "Шинэ · Blackmagic Design 2110 IP", en: "New · Blackmagic Design 2110 IP" },
    title: { mn: "Blackmagic Ethernet Switch 820", en: "Blackmagic Ethernet Switch 820" },
    lead: {
      mn: "SMPTE-2110 IP видео сүлжээний 100G свитч: 8 ширхэг 100G порт, 10G болон 1G портуудтай. Камер, свитчер, мониторуудыг нэг IP сүлжээнд холбож, урд самбараасаа шууд чиглүүлнэ.",
      en: "A 100G switch for SMPTE-2110 IP video: eight 100G ports plus 10G and 1G ports. Connect cameras, switchers and monitors on one IP network and route them from the front panel.",
    },
    cta: {
      label: { mn: "Үнийн санал авах", en: "Request a quote" },
      href: ["contact"],
    },
    image: "bmd-switch-820",
    imageAlt: "Blackmagic Ethernet Switch 820",
    wide: true,
  },
];
