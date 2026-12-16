import type { Text } from "@/content/site";

// Planning tools shown in the header menu and on the home page. Only the LED calculator is live;
// the meeting-room planner and the projector calculator open a "Coming soon" page for now.
export type Tool = {
  slug: string;
  title: Text;
  desc: Text;
  ready: boolean;
  icon: "led" | "room" | "projector";
};

export const tools: Tool[] = [
  {
    slug: "led-calculator",
    title: { mn: "LED тооцоолуур", en: "LED calculator" },
    desc: {
      mn: "Дэлгэцийн хэмжээ, pixel pitch, модулийн тоо, үзэх зай.",
      en: "Screen size, pixel pitch, cabinet count and viewing distance.",
    },
    ready: true,
    icon: "led",
  },
  {
    slug: "meeting-room-planner",
    title: { mn: "Хурлын танхим төлөвлөгч", en: "Meeting room planner" },
    desc: {
      mn: "Танхимын хэмжээ, суудлын тоонд тохирох дэлгэц, дуу, камер.",
      en: "Displays, audio and cameras to suit your room size and seating.",
    },
    ready: false,
    icon: "room",
  },
  {
    slug: "projector-calculator",
    title: { mn: "Проектор тооцоолуур", en: "Projector calculator" },
    desc: {
      mn: "Дэлгэцийн хэмжээ, проекторын зай, линз, гэрэлтэлт.",
      en: "Screen size, throw distance, lens and brightness.",
    },
    ready: false,
    icon: "projector",
  },
];

export const toolsLabel: Text = {
  mn: "Төлөвлөх хэрэгсэл",
  en: "Planning tools",
};
export const soonLabel: Text = { mn: "Тун удахгүй", en: "Coming soon" };
