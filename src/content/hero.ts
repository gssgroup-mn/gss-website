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
    image: "momentum-5",
    imageAlt: "Sennheiser MOMENTUM 5 Wireless",
  },
  {
    id: "blackmagic-ip",
    eyebrow: { mn: "Шинэ · Blackmagic Design", en: "New · Blackmagic Design" },
    title: { mn: "ATEM Constellation IP", en: "ATEM Constellation IP" },
    lead: {
      mn: "SMPTE-2110 стандартад бүрэн нийцсэн шууд дамжуулалтын свитчер: 100G Ethernet, 64 хүртэл оролт, бүрэн давхардсан (redundant) холболт. Телевиз, студийн IP шилжилтэд.",
      en: "A fully SMPTE-2110 native live production switcher: 100G Ethernet, up to 64 inputs and fully redundant connections, for broadcasters moving to IP.",
    },
    cta: {
      label: { mn: "Үнийн санал авах", en: "Request a quote" },
      href: ["contact"],
    },
    // image: "atem-constellation-ip",
  },
];
