// Sennheiser Hearing showcase. To add or swap a headphone: put a white-background product shot,
// cropped square, in public/products as <image>-1600.webp and <image>-800.webp, then add a line here.
import type { Text } from "@/content/site";

export const shopUrl = "https://globalstore.mn/t/audio/headphones";
export const soundbarShopUrl = "https://globalstore.mn/t/audio/soundbar";

export type ShowcaseProduct = {
  id: string;
  name: string;
  type: Text;
  image: string;
};

export const sennheiserProducts: ShowcaseProduct[] = [
  {
    id: "momentum-5",
    name: "MOMENTUM 5 Wireless",
    type: { mn: "Утасгүй толгойн чихэвч", en: "Wireless headphones" },
    image: "momentum-5",
  },
  {
    id: "momentum-tw4",
    name: "MOMENTUM True Wireless 4",
    type: { mn: "Утасгүй чихэвч", en: "True wireless earbuds" },
    image: "momentum-tw4",
  },
  {
    id: "msport1",
    name: "MSPORT1 Earbuds",
    type: { mn: "MOMENTUM Sport-ын чихэвчний иж бүрдэл", en: "Earbuds set for MOMENTUM Sport" },
    image: "msport1",
  },
  {
    id: "accentum-tw",
    name: "ACCENTUM True Wireless",
    type: { mn: "Утасгүй чихэвч", en: "True wireless earbuds" },
    image: "accentum-tw",
  },
  {
    id: "accentum-open",
    name: "ACCENTUM Open",
    type: { mn: "Нээлттэй загварын утасгүй чихэвч", en: "Open-fit wireless earbuds" },
    image: "accentum-open",
  },
  {
    id: "soundprotex",
    name: "SoundProtex",
    type: { mn: "Сонсгол хамгаалах чихний бөглөө", en: "Hearing protection earplugs" },
    image: "soundprotex",
  },
  {
    id: "hd-800s",
    name: "HD 800 S",
    type: { mn: "Аудиофил чихэвч", en: "Audiophile headphones" },
    image: "hd-800s",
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

// ---------------------------------------------------------------------------------------------
// Intro and product categories, word for word from "Sennheiser_Hearing.docx".
// Hearing Solutions has English only so far (from the doc's category picture); the senior sales
// manager will send the Mongolian, which replaces the `mn` text below.

export const sennheiserIntro = {
  title: { mn: "Sennheiser Hearing – Experience Sound Like Never Before", en: "Sennheiser Hearing – Experience Sound Like Never Before" } as Text,
  body: {
    mn: [
      "1945 онд үүсгэн байгуулагдсан Sennheiser брэнд нь дэлхийн аудио технологийн салбарт тэргүүлэгч брэндүүдийн нэг бөгөөд дуу авианы дээд зэргийн чанар, шинэлэг технологи, сонсох онцгой мэдрэмжийг хэрэглэгчдэд хүргэдгээрээ дэлхийд танигдсан юм.",
      "Sennheiser брэнд нь олон арван жилийн туршлага, инженерчлэлийн ур чадвар, тасралтгүй хөгжүүлэлтийг орчин үеийн дэвшилтэт технологитой хослуулан аудио технологийн салбарт шинэ стандартыг тодорхойлсоор байна.",
      "Хөгжмийн хамгийн нарийн өнгө аясыг мэдрэх, өдөр тутмын харилцаанд яриаг тод сонсох гээд дуу авиатай холбоотой бүхий л хэрэглээнд Sennheiser чанар, тав тух, сонсох онцгой мэдрэмжийг эрхэмлэдэг.",
    ],
    en: [
      "With a legacy of innovation and excellence since 1945, Sennheiser is one of the world's leading audio brands, renowned for delivering exceptional sound quality and outstanding listening experiences.",
      "Combining decades of audio expertise with cutting-edge technology, Sennheiser brings premium sound into everyday life through a diverse range of consumer products, including over-ear and in-ear headphones, wireless earbuds, soundbars, and hearing solutions.",
      "From immersive music experiences to clearer conversations and enhanced everyday listening, Sennheiser is committed to making every sound experience more enjoyable, personal, and meaningful.",
    ],
  },
  closing: { mn: "Sennheiser – Building the Future of Audio.", en: "Sennheiser – Building the Future of Audio." } as Text,
  categoriesTitle: { mn: "Бүтээгдэхүүний төрлүүд", en: "Product Categories" } as Text,
};

export type SennheiserCategory = {
  id: string;
  title: string;
  tagline?: Text;
  body: { mn: string[]; en: string[] };
  image?: string;
  /** Store page for "Shop now"; defaults to the headphones page. */
  shop?: string;
  /** A wide picture (…-1280/-2560.webp) shown full width above the text instead of the side image. */
  banner?: string;
};

export const sennheiserCategories: SennheiserCategory[] = [
  {
    id: "headphones",
    title: "Wireless & Wired Headphones",
    tagline: { mn: "Don't just listen to your music. Feel it.", en: "Don't just listen to your music. Feel it." },
    body: {
      mn: [
        "80 гаруй жилийн турш Sennheiser нь аудио технологийн салбарт өндөр чанар, шинэлэг шийдэл, инженерчлэлийн ур чадвараараа тэргүүлж, мэргэжлийн түвшний дуугаралтыг өдөр тутмын хэрэглээний тав тухтай хослуулсан чихэвчийг бүтээсээр ирсэн.",
        "Найдвартай ажиллагаа, хэрэглэхэд хялбар байдал, дуу авианы гайхалтай чанарыг хослуулсан Sennheiser-ийн чихэвчнүүд нь хөгжмийн жинхэнэ таашаалыг бүрэн мэдрэх боломжийг танд олгоно.",
      ],
      en: [
        "For over 80 years, Sennheiser has set the standard for audio excellence, crafting headphones that bridge the gap between professional-grade performance and everyday listening pleasure.",
        "Reliable and easy to handle, Sennheiser's wireless headphones truly unleash the joy of sound.",
      ],
    },
    image: "accentum-plus",
  },
  {
    id: "earbuds",
    title: "True Wireless Earbuds",
    tagline: { mn: "Earbuds that put sound first.", en: "Earbuds that put sound first." },
    body: {
      mn: [
        "Sennheiser-ийн шинэ үеийн утасгүй чихэвчнүүд нь дэвшилтэт аудио технологи, инновацыг хослуулж, хаана ч, хэзээ ч хөгжмийг өндөр чанартай сонсох боломжийг бүрдүүлнэ.",
        "Хэрэглэгчдийн төрөл бүрийн хэрэгцээ, хүсэл сонирхол, үнийн сонголтод нийцүүлэн загвар бүрийг нарийн боловсруулж, дуу авианы чанар болон хэрэглээний тав тухыг эрхэмлэн бүтээсэн. Ингэснээр хүн бүр өөрийн хэрэгцээнд тохирсон Sennheiser-ийн сонсох онцгой мэдрэмжийг мэдрэх боломжтой.",
      ],
      en: [
        "Enjoy the best listening experience anytime, anywhere, thanks to the leading audio technology and innovation in our new series of earbuds. Each new pair has been carefully developed to cater to all price points and feature requirements.",
      ],
    },
    image: "momentum-tw5",
  },
  {
    id: "audiophiles",
    title: "Audiophiles",
    tagline: { mn: "Дуу авианы төгс чанар. Хөгжмийн жинхэнэ мэдрэмж.", en: "Our ultimate, industry-reference headphones." },
    body: {
      mn: [
        "Sennheiser-ийн Аудиофил чихэвчнүүд нь дуу авиаг үнэн зөв, эх хувилбарт нь аль болох ойр сонсгохоос илүү өргөн хүрээний мэдрэмжийг бий болгодог. Энэ нь бичлэг бүрд шингэсэн хөгжмийн өнгө аяс, нарийн деталь, тухайн агшны сэтгэл хөдлөлийг гүн гүнзгий мэдрэх онцгой туршлага юм.",
        "Тухайн дуу хөгжимд ямар нэгэн өнгө нэмэхгүй, эх бичлэгийн жинхэнэ төрхийг алдагдуулахгүйгээр хамгийн тэнцвэртэй, нарийвчлалтайгаар хүргэх нь Sennheiser-ийн эрхэм зорилго билээ.",
      ],
      en: [
        "The audiophile journey goes far beyond the faithful reproduction of sound. It is the desire to connect with each recorded moment in time on the deepest emotional level. Doing so is an achievement of perfect equilibrium—neither adding to nor detracting from a source of the highest integrity. This is an adventure so ambitious that we have dedicated our entire purpose to it. Join us and you can, too.",
      ],
    },
    image: "hd-800s",
  },
  {
    id: "soundbars",
    title: "Soundbars",
    tagline: { mn: "The world's most immersive sound.", en: "The world's most immersive sound." },
    body: {
      mn: [
        "AMBEO Soundbar нь кино үзэх мөч бүрийг урьд өмнө байгаагүй гайхалтай, бодит мэт мэдрэмжээр дүүргэж, гэрийн кино театрын мэдрэмжийг цоо шинэ түвшинд хүргэнэ.",
        "Ганц төхөөрөмжөөрөө бүрэн хэмжээний гэрийн кино театрын орчныг бүрдүүлж, үзэгчийг үйл явдлын яг төвд байгаа мэт мэдрүүлэх онцгой, орон зайн хүрээлэх дуугаралтыг мэдрээрэй.",
        "Түүнчлэн ямар нэгэн төвөгтэй тохиргоо шаардлагагүй. Дэвшилтэт автомат тохируулгын технологи нь өрөөний акустик онцлогийг өөрөө таньж, виртуал чанга яригч үүсгэн, таны орчинд төгс тохирсон гайхалтай дуугаралтыг бий болгоно.",
      ],
      en: [
        "AMBEO Soundbars deliver a breathtaking cinematic experience that guarantees movie nights will never be the same again. Experience unique immersive sound from a single device that recreates a full home theater with the viewer right at the center of the action. All this without any complicated setup process, because our advanced self-calibration learns the acoustics of the room and generates virtual speakers.",
      ],
    },
    image: "ambeo-soundbars",
    shop: soundbarShopUrl,
  },
  {
    id: "hearing-solutions",
    title: "Hearing Solutions",
    body: {
      mn: [
        "Sennheiser сонсгол дэмжих төхөөрөмжүүд нь өдөр тутмын сонсголын чадварыг сайжруулах, яриаг илүү тод, ойлгомжтой сонсох, сонсголыг хамгаалах зориулалттай бүтээгдэхүүний өргөн сонголттой.",
      ],
      en: [
        "Sennheiser Hearing Solutions offers a comprehensive range of products designed to enhance everyday hearing, improve speech intelligibility and protect hearing health. Its portfolio includes wireless TV listening systems, conversation-enhancing earbuds, OTC hearing aids and specialized hearing protection products, catering to individuals with hearing difficulties and consumers seeking better listening experiences.",
      ],
    },
    image: "all-day-clear",
  },
];
