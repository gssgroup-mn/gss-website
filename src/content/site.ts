// Single source of truth for the sitemap (from "GSS Website – Initial Structure").
// Every page is generated from this tree, so adding a page = adding a node here.

export const locales = ["mn", "en"] as const;
export type Locale = (typeof locales)[number];
export type Text = Record<Locale, string>;

export type PageNode = {
  slug: string;
  title: Text;
  summary: Text;
  children?: PageNode[];
  /** Shown in the main navigation bar */
  inNav?: boolean;
  /** Pending content owner, shown on staging so reviewers know what is missing */
  contentOwner?: Text;
};

export const company = {
  name: "Globalsmart Solution LLC",
  short: "GSS",
  founded: 2015,
  store: "https://globalstore.mn",
  group: "https://globalgroup.mn",
};

export const pages: PageNode[] = [
  {
    slug: "solutions",
    inNav: true,
    title: { mn: "Шийдлүүд", en: "Solutions" },
    summary: {
      mn: "Өргөн нэвтрүүлэг, амьд дуу, студи, хурлын танхим болон дэлгэцийн системийн бүрэн шийдэл.",
      en: "Complete systems for broadcast, live sound, studios, meeting rooms and displays.",
    },
    children: [
      {
        slug: "proav",
        title: { mn: "ProAV", en: "ProAV" },
        summary: {
          mn: "Өргөн нэвтрүүлэг, кино үйлдвэрлэл болон мэргэжлийн аудио систем.",
          en: "Broadcast, film production and professional audio systems.",
        },
        children: [
          {
            slug: "broadcast-video-production",
            title: { mn: "Өргөн нэвтрүүлэг ба кино", en: "Broadcast and Film" },
            summary: {
              mn: "Телевиз, студи, кино үйлдвэрлэлийн мэргэжлийн тоног төхөөрөмж, систем.",
              en: "Professional equipment and systems for TV, studios and film production.",
            },
          },
          {
            slug: "professional-audio",
            title: { mn: "Мэргэжлийн аудио шийдэл", en: "Professional Audio Solutions" },
            summary: {
              mn: "Спикер систем, микрофон, студийн тоног төхөөрөмж, тайз, арга хэмжээний дуу өсгөлт.",
              en: "Speaker systems, microphones, studio equipment and live sound for stages and events.",
            },
          },
        ],
      },
      {
        slug: "corporate",
        title: { mn: "Байгууллагад", en: "Corporate" },
        summary: {
          mn: "Дэлгэц, гэрэлтүүлэг, хурлын танхимын системийг байгууллагын хэрэгцээнд.",
          en: "Displays, lighting and meeting-room systems for organisations.",
        },
        children: [
          {
            slug: "displays-led-projection",
            title: { mn: "Дэлгэц, дүрс дүрслэлийн шийдэл", en: "Visual Display Solutions" },
            summary: {
              mn: "LED дэлгэц, проекц, видео хана, мэдээллийн дэлгэцийн систем.",
              en: "LED screens, projection, video walls and information displays.",
            },
          },
          {
            slug: "lighting",
            title: { mn: "Мэргэжлийн гэрэлтүүлгийн шийдэл", en: "Professional Lighting Solutions" },
            summary: {
              mn: "Тоглолт, театр, телевиз, кино болон корпоратив арга хэмжээний гэрэлтүүлэг.",
              en: "Lighting for concerts, theatre, TV, film and corporate events.",
            },
          },
          {
            slug: "conference-rooms",
            title: { mn: "Хурлын танхимын шийдэл", en: "Conference Room Solutions" },
            summary: {
              mn: "Хурлын өрөө, дуу хоолой өсгөлт, зарлан мэдээлэх (PA) систем.",
              en: "Meeting rooms, speech reinforcement and public address (PA) systems.",
            },
          },
        ],
      },
      {
        slug: "sennheiser-hearing",
        title: { mn: "Sennheiser Hearing", en: "Sennheiser Hearing" },
        summary: {
          mn: "Sennheiser-ийн хэрэглээний чихэвч ба AMBEO дуу.",
          en: "Sennheiser consumer headphones and AMBEO sound.",
        },
      },
    ],
  },
  {
    slug: "studio",
    inNav: true,
    title: { mn: "Тайзны 3D төлөвлөгч", en: "3D stage planner" },
    summary: {
      mn: "Заал, тайз, дэлгэцийнхээ хэмжээг оруулаад тохирох тоног төхөөрөмж, байрлал, кабелийн холболтоо өөрөө төлөвлөөрэй.",
      en: "Enter your hall, stage and screen sizes, then plan the equipment, placement and cabling yourself.",
    },
  },
  {
    slug: "led-calculator",
    inNav: true,
    title: { mn: "LED тооцоолуур", en: "LED calculator" },
    summary: {
      mn: "Дэлгэцийн хэмжээ, пикселийн алхмаа сонгоод кабинетын тоо, нягтрал, харах зайг шууд хараарай.",
      en: "Choose a size and pixel pitch to see cabinet count, resolution and viewing distance instantly.",
    },
  },
  {
    slug: "meeting-room-planner",
    title: { mn: "Хурлын танхим төлөвлөгч", en: "Meeting room planner" },
    summary: {
      mn: "Танхимын хэмжээ, суудлын тоонд тохирох дэлгэц, дуу, камер. Тун удахгүй.",
      en: "Displays, audio and cameras to suit your room size and seating. Coming soon.",
    },
  },
  {
    slug: "projector-calculator",
    title: { mn: "Проектор тооцоолуур", en: "Projector calculator" },
    summary: {
      mn: "Дэлгэцийн хэмжээ, проекторын зай, линз, гэрэлтэлт. Тун удахгүй.",
      en: "Screen size, throw distance, lens and brightness. Coming soon.",
    },
  },
  {
    slug: "partners",
    inNav: true,
    title: { mn: "Хамтрагч брэндүүд", en: "Partner Brands" },
    summary: {
      mn: "Бидний албан ёсоор төлөөлдөг брэндүүд.",
      en: "The brands we officially represent.",
    },
    contentOwner: { mn: "Брэндийн лого, жагсаалт — Борлуулалт/Маркетинг", en: "Brand logos and list — Sales/Marketing" },
  },
  {
    slug: "projects",
    inNav: true,
    title: { mn: "Төслүүд", en: "Projects" },
    summary: {
      mn: "Бидний суурилуулсан систем, хэрэгжүүлсэн төслүүд.",
      en: "Systems we have designed and installed.",
    },
  },
  {
    slug: "about",
    inNav: true,
    title: { mn: "Бидний тухай", en: "About Us" },
    summary: {
      mn: "",
      en: "",
    },
    children: [
      {
        slug: "showroom",
        title: { mn: "Шоурүм", en: "Showroom" },
        summary: {
          mn: "Төхөөрөмжийг биечлэн туршиж үзэх боломжтой үзэсгэлэнгийн танхим.",
          en: "See and try the equipment in person.",
        },
      },
    ],
  },
  {
    slug: "news",
    title: { mn: "Мэдээ, арга хэмжээ", en: "News & Events" },
    summary: {
      mn: "Бидний зохион байгуулсан үзэсгэлэн, семинар, арга хэмжээ.",
      en: "Expos, seminars and events we have organised.",
    },
  },
  {
    slug: "contact",
    title: { mn: "Холбоо барих", en: "Contact" },
    summary: {
      mn: "Хэрэгцээгээ бичээд үлдээгээрэй. Манай борлуулалтын инженер ажлын 1 өдрийн дотор холбогдоно.",
      en: "Tell us what you need. A sales engineer will contact you within one working day.",
    },
  },
];

/** Solutions pages show a "Coming soon" page until their content is ready (Sennheiser Hearing stays open). Set to false to bring them back. */
export const solutionsComingSoon = false;

/** The 3D stage planner is closed for now (director, Dec 2026). Set to true to bring it back. */
export const studioOpen = false;

/** Old addresses from before the Dec 2026 menu change, sent on to the page that replaced them. */
export const redirects: Record<string, string[]> = {
  "solutions/proav/live-audio": ["solutions", "proav", "professional-audio"],
  "solutions/proav/audio-studio": ["solutions", "proav", "professional-audio"],
  "solutions/proav/stage-studio-lighting": ["solutions", "corporate", "lighting"],
  "solutions/corporate/pa-systems": ["solutions", "corporate", "conference-rooms"],
  "solutions/corporate/corporate-others": ["solutions", "corporate"],
  "solutions/consumer": ["solutions", "sennheiser-hearing"],
  "solutions/consumer/sennheiser-headphones": ["solutions", "sennheiser-hearing"],
  "solutions/consumer/ambeo": ["solutions", "sennheiser-hearing"],
};

export type Flat = { node: PageNode; path: string[]; parents: PageNode[] };

export function flatten(nodes = pages, path: string[] = [], parents: PageNode[] = []): Flat[] {
  return nodes.flatMap((n) => {
    const p = [...path, n.slug];
    return [{ node: n, path: p, parents }, ...flatten(n.children ?? [], p, [...parents, n])];
  });
}

export function findByPath(path: string[]): Flat | undefined {
  return flatten().find((f) => f.path.join("/") === path.join("/"));
}

export const ui = {
  quote: { mn: "Үнийн санал авах", en: "Request a quote" },
  store: { mn: "Онлайн дэлгүүр", en: "Online store" },
  support: { mn: "Тусламж", en: "Support" },
  home: { mn: "Нүүр", en: "Home" },
  draft: {
    mn: "Туршилтын хувилбар — агуулга бэлтгэгдэж байна",
    en: "Staging preview — content in progress",
  },
  pending: { mn: "Хүлээгдэж буй агуулга", en: "Content pending" },
  explore: { mn: "Дэлгэрэнгүй", en: "Learn more" },
  menu: { mn: "Цэс", en: "Menu" },
  close: { mn: "Хаах", en: "Close" },
  language: { mn: "English", en: "Монгол" },
} satisfies Record<string, Text>;
