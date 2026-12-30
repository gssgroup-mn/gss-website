// Company content from the "GSS profile 2026" deck. English is the original; the Mongolian
// comes from the director's solution texts and the "Website_orchuulga" translation (Dec 2026).
import type { Text } from "@/content/site";

export type SolutionKey = "broadcast" | "audio" | "display" | "lighting" | "conference";

/** The same list in both languages. */
export type TextList = { mn: string[]; en: string[] };

export const contact = {
  phones: [
    { label: "Sales", tel: "+97675115577", text: "+976 7511-5577" },
    { label: "Office", tel: "+97675115151", text: "+976 7511-5151" },
  ],
  email: "sales@gssgroup.mn",
  addressMn: "Улаанбаатар 16052, Баянгол дүүрэг, Энхтайвны өргөн чөлөө, UB Platinum, 5 давхар",
  address: "5th floor, UB Platinum building, Peace Avenue, Bayangol district, Ulaanbaatar 16052, Mongolia",
};

export const vision: Text = {
  mn: "Бид, эрүүл амьдралын хэв маяг, технологийн шинэчлэл, соёлын бүтээлч үйлдвэрлэлийг цогцлоон, нийгмийн тогтвортой хөгжлийн төлөө манлайлагч байна.",
  en: "We bring together healthy lifestyles, technological innovation and creative cultural production, and lead the way for the sustainable development of society.",
};

export const mission: TextList = {
  mn: ["Найдвартай технологи, оновчтой шийдлээр харилцагчийн боломж, бүтээлч байдлыг нэмэгдүүлэх."],
  en: ["To expand our clients' possibilities and creativity with reliable technology and well-fitted solutions."],
};

/** Who we are: the company description shown above the vision and mission. */
export const companyIntro: TextList = {
  mn: [
    "Глобалсмарт Солюшн ХХК нь телевиз, өргөн нэвтрүүлэг, кино болон контент үйлдвэрлэлийн тоног төхөөрөмж, мэргэжлийн аудио, видео систем шийдэл, орчуулгын болон зарлан мэдээлэх (PA) системийн төлөвлөлт, нийлүүлэлт, суурилуулалт, системийн интеграцийн чиглэлээр мэргэшсэн компани юм.",
  ],
  en: [
    "Globalsmart Solution LLC specializes in supplying, installing, and integrating comprehensive solutions for television and broadcasting equipment, film and content production systems, professional audio and video systems, interpretation systems, and public address (PA) systems.",
  ],
};

export const activities: TextList = {
  mn: [
    "Телевиз, өргөн нэвтрүүлгийн тоног төхөөрөмж ба шийдэл",
    "Кино, контент бүтээлийн тоног төхөөрөмж ба шийдэл",
    "Мэргэжлийн аудио тоног төхөөрөмж ба шийдэл",
    "Видео тоног төхөөрөмж ба шийдэл",
    "Орчуулгын болон олон хэлний хурлын систем",
    "Зарлан мэдээлэх (PA) систем",
  ],
  en: [
    "Television and broadcasting equipment and solutions",
    "Film and content production equipment and solutions",
    "Professional audio equipment and solutions",
    "Video equipment and solutions",
    "Interpretation and multilingual conference systems",
    "Public address (PA) systems",
  ],
};

export const approachLead: Text = {
  mn: "Төслийн анхны санаанаас эхлэн бүрэн хэрэгжүүлж, ашиглалтад хүлээлгэн өгөх хүртэлх үйл явц.",
  en: "How we deliver successful projects from concept to completion.",
};

export const approach: { title: Text; body: Text }[] = [
  {
    title: { mn: "Асуудлыг зөв тодорхойлох", en: "Defining the problem right" },
    body: {
      mn: "Үр дүнтэй шийдлийн суурь нь үйлчлүүлэгчийн зорилго, хэрэгцээ, тулгамдаж буй асуудлыг зөв тодорхойлохоос эхэлдэг. Бид харилцагчийн шаардлагыг нарийвчлан судалж, байгууллагын үйл ажиллагаа болон бизнесийн зорилгод нийцсэн оновчтой шийдлийг боловсруулдаг.",
      en: "Understanding our clients' objectives and challenges is the foundation of every successful project. We identify requirements clearly to deliver solutions that meet operational and business needs.",
    },
  },
  {
    title: { mn: "Зураг төсөл, шийдэл", en: "Design & engineering" },
    body: {
      mn: "Төслийн техникийн шаардлага, орчны нөхцөл, хэрэглээний онцлогт үндэслэн мэргэжлийн программ хангамжийн тусламжтайгаар системийн нарийвчилсан загварчлал, төлөвлөлтийг гүйцэтгэнэ.",
      en: "Using professional audio, video and lighting simulation tools, we design reliable, efficient and tailored solutions that ensure optimal system performance.",
    },
  },
  {
    title: { mn: "Суурилуулалт, тохиргоо", en: "Installation & setup" },
    body: {
      mn: "Бид тоног төхөөрөмж, системийн суурилуулалт, холболт, тохируулга болон туршилтыг техникийн стандартын дагуу гүйцэтгэнэ. Ингэснээр системийн найдвартай, тогтвортой ажиллагааг хангаж, үйлдвэрлэлийн үйл явц болон өдөр тутмын ашиглалтын явцад үүсэх эрсдэлийг бууруулна.",
      en: "Our team ensures proper installation, integration and testing of all systems, delivering stable operation and minimising risks throughout production and daily use.",
    },
  },
  {
    title: { mn: "Борлуулалтын дараах үйлчилгээ", en: "After-sales support" },
    body: {
      mn: "Бид системийн найдвартай, тогтвортой ажиллагааг хангах зорилгоор техникийн дэмжлэг, засвар үйлчилгээг үзүүлдэг. Ингэснээр тоног төхөөрөмжийн ашиглалтын хугацааг уртасгаж, харилцагчийн хөрөнгө оруулалтын үнэ цэнийг хадгалах, урт хугацааны найдвартай хамтын ажиллагааг бүрдүүлэх нөхцөл бий болдог.",
      en: "We provide ongoing technical support and maintenance to maximise system performance and protect our clients' investment, building long-term partnerships based on trust and reliability.",
    },
  },
];

export type Milestone = {
  year: string;
  title: Text;
  items: Text[];
  /** "group" = Global Telecom / Global Negdel before GSS; "gss" = GSS from 2015 */
  era: "group" | "gss";
  /** Optional photo shown at the top of the card (path under public/). */
  img?: string;
};

/**
 * Company history, one card per event, word for word from "Website_orchuulga_1.docx" (the
 * timeline picture and the 2024/2025 lines). English is the developer's translation.
 */
export const history: Milestone[] = [
  {
    year: "1991",
    era: "group",
    title: { mn: "МОНТЕЛ ХХК", en: "MONTEL LLC" },
    items: [
      { mn: "Монголын холбооны чиглэлийн анхны хувийн компани үүсгэн байгуулагдав.", en: "Founded as Mongolia's first private telecommunications company." },
    ],
  },
  {
    year: "1993",
    era: "group",
    title: { mn: "ДОТУУР ХОЛБООНЫ СТАНЦ", en: "INTERCOM EXCHANGE" },
    items: [
      { mn: "Монголдоо анхны дотуур холбооны станцыг зохион бүтээн, үйлдвэрлэж 21 аймаг 3 хотод суурилуулав.", en: "Designed and manufactured Mongolia's first intercom exchange and installed it in 21 provinces and 3 cities." },
    ],
  },
  {
    year: "1993",
    era: "group",
    title: { mn: "PANASONIC", en: "PANASONIC" },
    items: [
      { mn: "Panasonic корпорациас Дотуур холбооны станцыг анх удаа импортлов.", en: "Imported an intercom exchange from Panasonic Corporation for the first time." },
    ],
  },
  {
    year: "2001",
    era: "group",
    title: { mn: "ГЛОБАЛ ТЕЛЕКОМ ХХК", en: "GLOBAL TELECOM LLC" },
    items: [
      { mn: "Үүсгэн байгуулагдав. Panasonic-н холбооны тоног төхөөрөмжийн албан ёсны засвар үйлчилгээний төвийг байгуулав.", en: "Founded. Established the official service centre for Panasonic communications equipment." },
    ],
  },
  {
    year: "2007",
    era: "group",
    title: { mn: "ГЛОБАЛ ЭЛЕКТРОНИКС ХХК", en: "GLOBAL ELECTRONICS LLC" },
    items: [
      { mn: "Panasonic-н гэр ахуйн барааг хэрэглэгчдэд хүргэх зорилгоор Глобал Электроникс ХХК-г байгуулав.", en: "Established Global Electronics LLC to bring Panasonic home appliances to customers." },
    ],
  },
  {
    year: "2008",
    era: "group",
    title: { mn: "PANASONIC ТӨВ", en: "PANASONIC CENTER" },
    items: [
      { mn: "Panasonic төвийг нээн гэр ахуйн цахилгаан барааг албан ёсны эрхтэйгээр борлуулж эхлэв.", en: "Opened the Panasonic Center and began selling home appliances as an authorised dealer." },
    ],
  },
  {
    year: "2012, 2013",
    era: "group",
    title: { mn: "ТЕЛЕВИЗ, ӨРГӨН НЭВТРҮҮЛГИЙН БИЗНЕС", en: "TV AND BROADCASTING BUSINESS" },
    items: [
      { mn: "Өргөн нэвтрүүлэг, Мэргэжлийн дуу дүрсний бизнесийн үйл ажиллагааг эхлэв.", en: "Started the broadcasting and professional audio-visual business." },
      { mn: "МҮОНРТ-ийн Студи, Телевизийн төв аппаратын системийг HD форматын системд шилжүүлэх төслийг гүйцэтгэв.", en: "Carried out the project to move MNB's studio and central TV control systems to HD." },
    ],
  },
  {
    year: "2014",
    era: "group",
    title: { mn: "МҮОНРТ ЯВУУЛЫН СТАНЦ", en: "MNB OUTSIDE BROADCAST VAN" },
    items: [
      { mn: "Монголын анхны Fiber Optic буюу Шилэн кабелийн камертай HD форматын бага оврын Явуулын станцын шийдэл, интеграци, нийлүүлэлт, суурилалтыг гүйцэтгэв.", en: "Designed, integrated, supplied and installed Mongolia's first compact HD outside broadcast van with fibre-optic cameras." },
    ],
  },
  {
    year: "2015",
    era: "gss",
    title: { mn: "ГЛОБАЛСМАРТ СОЛЬЮШН ХХК", en: "GLOBALSMART SOLUTION LLC" },
    items: [
      { mn: "Глобал Телеком ХХК нь бизнесийн цар хүрээг тэлэх зорилгоор Глобалсмарт Сольюшн ХХК болох охин компани байгуулав.", en: "Global Telecom LLC founded its subsidiary Globalsmart Solution LLC to expand the scope of its business." },
    ],
  },
  {
    year: "2015",
    era: "gss",
    title: { mn: "ИХ ТАЛЫН НҮҮДЭЛЧИД ба ТОРГОНЫ ЗАМ", en: "NOMADS OF THE GREAT STEPPE AND THE SILK ROAD" },
    items: [
      { mn: "Хятад Монголын хамтарсан Археологийн судалгааны 10 жилийн ойн үзэсгэлэнг Panasonic-н тоног төхөөрөмжөөр ивээн тэтгэн хамтран ажиллав.", en: "Sponsored and supported, with Panasonic equipment, the exhibition marking 10 years of joint Chinese–Mongolian archaeological research." },
    ],
  },
  {
    year: "2015, 2016",
    era: "gss",
    title: { mn: "ЭМСЯ ТЕЛЕМЕДИЦИН, БСШУЯ ТЕЛЕ-ХУРАЛ", en: "TELEMEDICINE AND TELECONFERENCING FOR TWO MINISTRIES" },
    items: [
      { mn: "Аймаг, дүүрэг, сум, өрхийн эмнэлгүүд болох нийт 12 цэг мөн Монгол улсын 5 их сургуулийн зайны сургалтын төвүүдэд Теле-хурлын тоног төхөөрөмж нийлүүлж суурилуулах төслийг гүйцэтгэв.", en: "Supplied and installed teleconferencing equipment at 12 provincial, district, soum and family hospitals for the Ministry of Health, and at the distance-learning centres of 5 Mongolian universities for the Ministry of Education." },
    ],
  },
  {
    year: "2016",
    era: "gss",
    title: { mn: "МОНГОЛЫН ЦАХИЛГААН ХОЛБОО ХК", en: "MONGOLIA TELECOM" },
    items: [
      { mn: "Аналоги кабелийн телевизийг тоон системд шилжүүлэх төслийг гүйцэтгэв.", en: "Carried out the project to move analogue cable television to a digital system." },
    ],
  },
  {
    year: "2017",
    era: "gss",
    title: { mn: "ARRI", en: "ARRI" },
    items: [
      { mn: "Motion picture камер, гэрэл гэрэлтүүлгээр Дэлхийн №1 үйлдвэрлэгч болох ARRI-н албан ёсны түнш болсоноор Content үйлдвэрлэлийн чиглэлийн бизнест хөл тавив.", en: "Became an official partner of ARRI, the world's leading maker of motion-picture cameras and lighting, and entered the content production business." },
    ],
  },
  {
    year: "2018",
    era: "gss",
    title: { mn: "MNB WORLD", en: "MNB WORLD" },
    items: [
      { mn: "МҮОНРТ-ийн шинээр байгуулсан студийн дүрс болон дууны системийн шийдэл, интеграци, угсралт суурилуулалтыг хийж гүйцэтгэв.", en: "Designed, integrated and installed the video and audio systems for MNB's new studio." },
      { mn: "MNB World нь Монгол улсыг дэлхийд сурталчилах цонх юм.", en: "MNB World is Mongolia's window to the world." },
    ],
  },
  {
    year: "2018",
    era: "gss",
    title: { mn: "SENNHEISER", en: "SENNHEISER" },
    items: [
      { mn: "Дууны тоног төхөөрөмж үйлдвэрлэгч Германы Sennheiser компаний Онцгой эрхт албан ёсны түнш болов.", en: "Became the exclusive official partner of Sennheiser, the German audio equipment maker." },
    ],
  },
  {
    year: "2020",
    era: "gss",
    title: { mn: "MACKIE", en: "MACKIE" },
    items: [
      { mn: "Дууны тоног төхөөрөмж үйлдвэрлэгч Америкийн Loud Audio компаний Онцгой эрхт албан ёсны түнш болов.", en: "Became the exclusive official partner of LOUD Audio, the American audio equipment maker." },
    ],
  },
  {
    year: "2021",
    era: "group",
    title: { mn: "ГЛОБАЛ НЭГДЭЛ ХХК", en: "GLOBAL NEGDEL LLC" },
    items: [
      { mn: "Глобал Телеком", en: "Global Telecom" },
      { mn: "Глобал Электроникс", en: "Global Electronics" },
      { mn: "Глобалсмарт Сольюшн", en: "Globalsmart Solution" },
      { mn: "Глобал Телеком Инженеринг", en: "Global Telecom Engineering" },
      { mn: "Дээрх компаниудын бүрэлдэхүүнтэйгээр ГЛОБАЛ НЭГДЭЛ ХХК үүсгэн байгуулагдав.", en: "GLOBAL NEGDEL LLC was founded, bringing these companies together." },
    ],
  },
  {
    year: "2022",
    era: "gss",
    title: { mn: "MUSIC TRIBE", en: "MUSIC TRIBE" },
    items: [
      { mn: "Английн Midas, Klark Teknik, Lab Gruppen, Lake, Tannoy, Turbosound, TC Electronic, TC Helicon, Behringer, Bugera, Coolaudio, Auratone зэрэг брэнд бүтээгдэхүүнийг үйлдвэрлэгчийн албан ёсны түнш болов.", en: "Became an official partner of the maker of brands including Midas, Klark Teknik, Lab Gruppen, Lake, Tannoy, Turbosound, TC Electronic, TC Helicon, Behringer, Bugera, Coolaudio and Auratone." },
    ],
  },
  {
    year: "2024",
    era: "gss",
    title: { mn: "SENNHEISER–SONOVA", en: "SENNHEISER–SONOVA" },
    items: [
      { mn: "Sennheiser–Sonova Consumer Hearing-ийн албан ёсны дистрибьютер болов.", en: "Became an official distributor of Sennheiser–Sonova Consumer Hearing." },
    ],
  },
  {
    year: "2025",
    era: "gss",
    title: { mn: "GSS 10 ЖИЛИЙН ОЙ", en: "GSS 10TH ANNIVERSARY" },
    items: [
      { mn: "GSS 10 жилийн ой", en: "GSS celebrated its 10th anniversary." },
    ],
  },
  {
    year: "2026",
    era: "gss",
    img: "/photos/history-cop17.webp",
    title: { mn: "COP17 | BLUE ZONE – ACTION DOME", en: "COP17 | BLUE ZONE – ACTION DOME" },
    items: [
      {
        mn: "COP17-ийн Blue Zone дахь Action Dome-ийн тайзны гэрэлтүүлэг, дотоод гэрэлтүүлэг болон дуу, дүрсний системийн шийдэл, гүйцэтгэлд GL events-тэй хамтран ажиллаж байна.",
        en: "Working with GL events on the stage lighting, interior lighting and audio-visual systems for the Action Dome in the COP17 Blue Zone, from design to delivery.",
      },
    ],
  },
];

export type SolutionText = { title: Text; paragraphs: TextList; includes?: TextList; brands: string[] };

/** Mongolian paragraphs: the director's solution texts (Dec 2026). English: the profile deck. */
export const solutionText: Record<SolutionKey, SolutionText> = {
  broadcast: {
    title: { mn: "Өргөн нэвтрүүлэг ба кино", en: "Broadcast and film" },
    paragraphs: {
      mn: [
        "Бид дэлхийн тэргүүлэгч үйлдвэрлэгчдийн албан ёсны дистрибьютерийн хувьд олон улсын стандартад нийцсэн, таны хэрэгцээнд тохирсон broadcast, кино үйлдвэрлэл болон студийн мэргэжлийн тоног төхөөрөмж, технологийг санал болгодог.",
        "Телевиз, студи, кино үйлдвэрлэл болон медиа байгууллагуудад зориулан системийн зураг төсөл, тоног төхөөрөмжийн интеграц, техникийн зөвлөгөө, суурилуулалт болон борлуулалтын дараах үйлчилгээг цогцоор нь хүргэнэ.",
        "Салбарын туршлага, мэргэшсэн инженерийн багийн ур чадварт тулгуурлан найдвартай, үр ашигтай, ирээдүйд өргөжих боломжтой мэргэжлийн шийдлүүдийг боловсруулж хэрэгжүүлдэг.",
      ],
      en: [
        "As an authorised distributor of world-renowned manufacturers from Japan, Germany, the United States and other leading markets, we supply professional broadcast, film and studio equipment to the Mongolian market. Our expertise extends beyond product supply, offering end-to-end solutions that support every stage of content production and broadcasting.",
        "We work closely with our clients to understand their operational requirements and objectives, enabling us to design and implement tailored systems that deliver optimal performance and reliability. Our services include system design, equipment integration, technical consultation, installation support and after-sales service.",
        "With extensive experience collaborating with television broadcasters, production studios, film companies and media organisations across Mongolia, we have established ourselves as a trusted partner in delivering innovative and future-ready broadcast and film technology solutions.",
      ],
    },
    brands: ["ARRI", "Ross Video", "Panasonic", "Blackmagic Design", "Fujifilm", "AJA", "Teradek", "Sachtler", "Libec", "Soliton", "Fortinge", "Datavideo", "SmallHD", "Hollyland"],
  },
  audio: {
    title: { mn: "Мэргэжлийн аудио шийдэл", en: "Professional audio" },
    paragraphs: {
      mn: [
        "Бид таны хэрэгцээ, орчин, ашиглалтын онцлогт нийцсэн мэргэжлийн аудио шийдлийг дэлхийн тэргүүлэгч брэндүүдийн бүтээгдэхүүн, технологид тулгуурлан санал болгодог.",
        "Спикер систем, бүх төрлийн микрофон, студийн тоног төхөөрөмжөөс эхлээд мэдээ, сурвалжлага болон контент бүтээгчдэд зориулсан мэргэжлийн тоног төхөөрөмж хүртэл өргөн хүрээний шийдлийг нийлүүлнэ.",
        "Бид олон улсын стандартад нийцүүлэн системийг төлөвлөж, зөвлөгөө, зураг төсөл, суурилуулалт, баталгаат болон засвар үйлчилгээ үзүүлж, шийдэл бүрийн найдвартай ажиллагааг ханган ажилладаг.",
      ],
      en: [
        "We deliver comprehensive professional audio solutions designed to meet the demanding requirements of live entertainment, broadcasting, content production and professional recording environments. Partnering with globally recognised manufacturers, including Sennheiser, we bring industry-leading technologies and world-class audio systems to the Mongolian market.",
        "Our solutions support a wide range of applications, including live performance venues, concert stages, broadcast studios, film and video production, recording facilities, houses of worship, educational institutions and corporate media environments.",
        "From intimate venues to large-scale productions, our solutions are engineered to deliver exceptional audio quality, reliability and operational efficiency. Backed by experienced engineers and industry expertise, we provide end-to-end consultation, system design, implementation and after-sales support to ensure the success of every project.",
      ],
    },
    brands: ["Sennheiser", "Neumann", "Turbosound", "Tannoy", "Midas", "Williams AV", "Lab.gruppen", "beyerdynamic", "Mackie", "Behringer", "Universal Audio", "Klark Teknik"],
  },
  display: {
    title: { mn: "Дэлгэц, дүрс дүрслэлийн шийдэл", en: "Indoor/outdoor LED, projection, video wall" },
    paragraphs: {
      mn: [
        "Бид байгууллагын хэрэгцээ, орчны онцлогт тохирсон дэлгэц, дүрс дүрслэлийн дэвшилтэт технологи, мэргэжлийн шийдлүүдийг санал болгодог.",
        "Broadcast, эвент, корпоратив орчин, боловсрол, төрийн байгууллага, худалдаа үйлчилгээ болон удирдлага, хяналтын төвүүдэд зориулан LED дэлгэц, проекц, мэдээллийн дэлгэцийн системийн зураг төсөл, тоног төхөөрөмжийн интеграц, суурилуулалт болон техникийн үйлчилгээг цогцоор нь хүргэнэ.",
        "Дүрсний өндөр чанар, найдвартай ажиллагаа, ашиглалтын үр ашигт тулгуурлан төрөл бүрийн орчинд тохирсон, өргөжүүлэх боломжтой мэргэжлийн шийдлүүдийг боловсруулж хэрэгжүүлдэг.",
      ],
      en: [
        "We provide advanced visual display solutions that enable organisations to deliver impactful and immersive visual experiences. Our professional-grade technologies are engineered for reliability, performance and exceptional image quality across a wide range of applications.",
        "Our solutions serve diverse sectors including broadcasting, live events, corporate environments, education, government institutions, retail, hospitality, command and control centres, and public venues.",
      ],
    },
    brands: ["Panasonic", "Dataton", "Absen", "ITC", "DDW"],
  },
  lighting: {
    title: { mn: "Мэргэжлийн гэрэлтүүлгийн шийдэл", en: "Stage and studio lighting" },
    paragraphs: {
      mn: [
        "Бид тоглолт, тайзны урлаг, телевиз, кино үйлдвэрлэл болон студийн орчинд зориулсан мэргэжлийн гэрэлтүүлгийн тоног төхөөрөмж, технологийн шийдлүүдийг санал болгодог.",
        "Концерт, театр, телевизийн студи, кино зураг авалт болон корпоратив арга хэмжээнд зориулан гэрэлтүүлгийн системийн зураг төсөл, тоног төхөөрөмжийн интеграц, суурилуулалт, тохируулга болон техникийн үйлчилгээг цогцоор нь хүргэнэ.",
        "Гэрлийн чанар, уран бүтээлийн уян хатан байдал, найдвартай ажиллагааг хослуулсан, орчны онцлог болон мэргэжлийн шаардлагад нийцсэн цогц шийдлүүдийг боловсруулж хэрэгжүүлдэг.",
      ],
      en: [
        "We provide professional lighting solutions for live events, broadcast productions, film productions, television studios, theatres, performance venues and corporate environments.",
        "From concert stages and theatrical productions to television studios and film sets, we provide complete turnkey lighting solutions that combine cutting-edge technology, operational reliability and creative flexibility.",
      ],
    },
    brands: ["Aputure", "ITC"],
  },
  conference: {
    title: { mn: "Хурлын танхимын шийдэл", en: "Conference room and PA" },
    paragraphs: {
      mn: [
        "Бид байгууллагын уулзалт, хурал зөвлөгөөн болон олон нийтэд мэдээлэл хүргэх хэрэгцээнд зориулсан аудио, дүрс болон хурлын нэгдсэн системийн мэргэжлийн шийдлүүдийг санал болгодог.",
        "Телевиз, студи, кино үйлдвэрлэл болон медиа байгууллагуудад зориулан системийн зураг төсөл, тоног төхөөрөмжийн интеграц, техникийн зөвлөгөө, суурилуулалт болон борлуулалтын дараах үйлчилгээг цогцоор нь хүргэнэ.",
        "Салбарын туршлага, мэргэшсэн инженерийн багийн ур чадварт тулгуурлан найдвартай, үр ашигтай, ирээдүйд өргөжих боломжтой мэргэжлийн шийдлүүдийг боловсруулж хэрэгжүүлдэг.",
      ],
      en: [
        "We provide integrated conference room and public address (PA) solutions designed to enhance communication, collaboration and information delivery across corporate, government, educational, hospitality and public-sector environments.",
        "Our solutions are tailored to the specific requirements of each project, ensuring exceptional speech intelligibility, seamless collaboration, intuitive operation and long-term reliability.",
      ],
    },
    // Mongolian list translated by the developer; to be checked.
    includes: {
      mn: [
        "Хурал, хэлэлцүүлгийн систем",
        "Видео хурлын систем",
        "PTZ болон хурлын камер",
        "Зарлан мэдээлэх (PA) болон яаралтай үед нүүлгэн шилжүүлэх дуут систем",
        "Орчуулгын болон хэл түгээх систем",
        "Системийн зураг төсөл, интеграц, суурилуулалт, техникийн дэмжлэг",
      ],
      en: [
        "Conference and discussion systems",
        "Video conferencing systems",
        "PTZ and conference cameras",
        "Public address (PA) and voice evacuation systems",
        "Interpretation and language distribution systems",
        "System design, integration, installation and technical support",
      ],
    },
    brands: ["Extron", "Taiden", "TOA", "ITC", "AVer"],
  },
};

/** Site page path → which profile solution text it shows. */
export const solutionPages: Record<string, SolutionKey> = {
  "solutions/proav/broadcast-video-production": "broadcast",
  "solutions/proav/professional-audio": "audio",
  "solutions/corporate/displays-led-projection": "display",
  "solutions/corporate/conference-rooms": "conference",
};

export const categoryLabel: Record<SolutionKey, Text> = {
  broadcast: { mn: "Өргөн нэвтрүүлэг, кино", en: "Broadcast & film" },
  audio: { mn: "Мэргэжлийн аудио", en: "Professional audio" },
  display: { mn: "LED, дэлгэц", en: "LED & display" },
  lighting: { mn: "Гэрэлтүүлэг", en: "Lighting" },
  conference: { mn: "Хурал, PA", en: "Conference & PA" },
};

export type Project = {
  id: number;
  name: Text;
  customer?: Text;
  /** Leave out when the year is not known: the project then lists last, with no year shown. */
  year?: number;
  /** Last year, for work that ran over more than one year (shown as 2021–2022). */
  until?: number;
  place: Text;
  brands: string[];
  category: SolutionKey;
};

const UB: Text = { mn: "Улаанбаатар", en: "Ulaanbaatar" };

export const projects: Project[] = [
  { id: 1, name: { mn: "Мастер контрол өрөөний тоног төхөөрөмж нийлүүлэх, суурилуулах", en: "Supply and installation of master control room equipment" }, customer: { mn: "Монголын үндэсний олон нийтийн радио, телевиз", en: "Mongolian National Broadcaster" }, year: 2013, place: UB, brands: ["Panasonic", "Ross Video"], category: "broadcast" },
  { id: 2, name: { mn: "Мэдээллийн албаны тоног төхөөрөмж нийлүүлэх, суурилуулах", en: "Supply and installation of newsroom equipment" }, customer: { mn: "Монголын үндэсний олон нийтийн радио, телевиз", en: "Mongolian National Broadcaster" }, year: 2013, place: UB, brands: ["Panasonic", "Ross Video"], category: "broadcast" },
  { id: 3, name: { mn: "HD Явуулын станц (OB VAN)", en: "HD outside broadcasting van" }, customer: { mn: "Монголын Үндэсний Олон нийтийн радио, телевиз", en: "Mongolian National Broadcaster" }, year: 2014, place: UB, brands: ["Panasonic"], category: "broadcast" },
  { id: 4, name: { mn: "Мастер контролын өрөөний тоног төхөөрөмж нийлүүлэлт болон угсралт", en: "Supply and installation of master control room equipment" }, customer: { mn: "SBN телевиз", en: "SBN TV" }, year: 2014, place: UB, brands: ["Ross Video"], category: "broadcast" },
  { id: 5, name: { mn: "Мэргэжлийн дэлгэц нийлүүлэлт болон угсралт", en: "Supply and installation of professional displays" }, customer: { mn: "Боловсрол телевиз", en: "Education TV" }, year: 2015, place: UB, brands: ["Panasonic"], category: "display" },
  { id: 6, name: { mn: "Камерын систем нийлүүлэх", en: "Supply of a professional broadcast camera system" }, customer: { mn: "Mongol HD телевиз", en: "Mongol HD TV" }, year: 2015, place: UB, brands: ["Panasonic"], category: "broadcast" },
  { id: 7, name: { mn: "Зарлан мэдээлэх системийн нийлүүлэлт болон угсралт", en: "Supply and installation of a public address system" }, customer: { mn: "Монгол Улсын Их Сургууль", en: "National University of Mongolia" }, year: 2016, place: UB, brands: ["Inter-M"], category: "conference" },
  { id: 8, name: { mn: "Зарлан мэдээлэх системийн нийлүүлэлт болон угсралт", en: "Supply and installation of a public address system" }, customer: { mn: "Шинэ нисэх онгоцны буудал", en: "New Airport" }, year: 2016, place: UB, brands: ["Inter-M"], category: "conference" },
  { id: 9, name: { mn: "Гэрэлтүүлгийн систем нийлүүлэлт болон угсралт", en: "Supply and installation of a lighting system" }, customer: { mn: "Монголын үндэсний олон нийтийн радио, телевиз", en: "Mongolian National Broadcaster" }, year: 2017, place: UB, brands: ["Canara Lighting"], category: "lighting" },
  { id: 10, name: { mn: "Видео хана нийлүүлэлт болон угсралт", en: "Supply and installation of a video wall" }, customer: { mn: "Монголын Үндэсний Их Сургууль", en: "Mongolian National University" }, year: 2020, place: UB, brands: ["DDW"], category: "display" },
  { id: 11, name: { mn: "LED дэлгэц нийлүүлэлт болон угсралт", en: "Supply and installation of LED" }, customer: { mn: "Төрийн ордон", en: "Government Palace" }, year: 2020, place: UB, brands: ["DDW"], category: "display" },
  { id: 12, name: { mn: "Студийн системийн шийдэл, камер ба аудио систем", en: "Broadcast system solution, camera and audio system" }, customer: { mn: "Сентрал ТВ", en: "Central TV" }, year: 2021, until: 2022, place: UB, brands: ["Ross Video", "Panasonic", "Blackmagic Design", "Clear-Com", "Sennheiser", "Canare", "Crestron", "Turbosound", "Sound Devices"], category: "broadcast" },
  { id: 14, name: { mn: "Студийн камерын систем", en: "Studio camera system" }, customer: { mn: "Bloomberg TV Mongolia", en: "Bloomberg TV Mongolia" }, year: 2022, place: UB, brands: ["Fujifilm", "Panasonic"], category: "broadcast" },
  { id: 15, name: { mn: "3–8 давхрын дижитал үзэсгэлэнгийн аудио, видео систем", en: "Audio and visual systems for the digital exhibition on floors 3–8" }, customer: { mn: "Чингис хааны үндэсний музей", en: "Chinggis Khaan National Museum" }, year: 2022, place: UB, brands: ["Panasonic", "Watchout", "Holosonic"], category: "display" },
  { id: 16, name: { mn: "Студийн камерын тохиргоо ба аудио систем", en: "Studio camera setup and audio system" }, customer: { mn: "Улаанбаатар Бродкастинг Систем (UBS)", en: "Ulaanbaatar Broadcasting System" }, year: 2022, place: UB, brands: ["Blackmagic Design", "Midas", "Sennheiser"], category: "broadcast" },
  { id: 17, name: { mn: "Телевизийн нэвтрүүлгийн тоног төхөөрөмж нийлүүлэх, суурилуулах", en: "Supply and installation of broadcast television equipment" }, customer: { mn: "Тэнгэр ТВ", en: "Tenger TV" }, year: 2022, place: UB, brands: ["Blackmagic Design", "Panasonic", "Midas", "Sennheiser"], category: "broadcast" },
  { id: 18, name: { mn: "Арга хэмжээний танхимын аудио, видео систем", en: "Event hall AV system" }, customer: { mn: "Достык ресторан", en: "Dostyk Restaurant" }, year: 2022, place: { mn: "Баян-Өлгий", en: "Bayan-Ölgii" }, brands: ["Turbosound", "Midas", "Sennheiser", "ITC"], category: "audio" },
  { id: 19, name: { mn: "Студийн систем, тоног төхөөрөмж нийлүүлэлт болон суурилуулалт", en: "Supply and installation of a broadcast system" }, customer: { mn: "Premier Sports Network", en: "Premier Sports Network" }, year: 2023, place: UB, brands: ["Ross Video", "AJA", "Blackmagic Design", "Panasonic", "Canare"], category: "broadcast" },
  { id: 20, name: { mn: "Студийн камерын систем нийлүүлэх", en: "Supply of a broadcast camera system" }, customer: { mn: "TM телевиз", en: "TM Television" }, year: 2024, place: UB, brands: ["Blackmagic Design", "Fujifilm", "YoloLiv"], category: "broadcast" },
  { id: 21, name: { mn: "Монголын анхны 12G өргөн нэвтрүүлгийн нэгдмэл дэд бүтэц (Hyperconverged), удирдлагын цогц систем", en: "Mongolia's first 12G hyperconverged broadcast infrastructure with an integrated control system" }, year: 2024, place: UB, brands: ["Ross Video", "Panasonic", "Blackmagic Design", "Midas"], category: "broadcast" },
  { id: 22, name: { mn: "Аудио хурлын систем", en: "Audio conference system" }, customer: { mn: "Дэлхийн банк", en: "World Bank" }, year: 2025, place: UB, brands: ["Taiden"], category: "conference" },
  { id: 23, name: { mn: "Дотор, гадна LED систем", en: "Indoor and outdoor LED system" }, customer: { mn: "Эко Кар Центр", en: "Eco Car" }, year: 2025, place: UB, brands: ["ITC"], category: "display" },
  { id: 24, name: { mn: "Видео систем", en: "Video system" }, customer: { mn: "Монгол Улсын Дээд шүүх", en: "Supreme Court of Mongolia" }, year: 2025, place: UB, brands: ["Blackmagic Design"], category: "broadcast" },
  { id: 25, name: { mn: "И-спорт нэвтрүүлгийн систем", en: "E-sport broadcast system" }, customer: { mn: "ESN телевиз", en: "ESN Television" }, year: 2025, place: UB, brands: ["Blackmagic Design", "Sennheiser", "Clear-Com"], category: "broadcast" },
  { id: 26, name: { mn: "Тайзны гэрэлтүүлэг, дотоод гэрэлтүүлэг болон дуу, дүрсний системийн шийдэл, гүйцэтгэл (GL events-тэй хамтран)", en: "Stage lighting, interior lighting and audio-visual systems, design to delivery (with GL events)" }, customer: { mn: "COP17 | Blue Zone – Action Dome", en: "COP17 | Blue Zone – Action Dome" }, year: 2026, place: UB, brands: [], category: "lighting" },
  { id: 27, name: { mn: "Радио студийн систем", en: "Radio studio system" }, customer: { mn: "92.5 ФМ", en: "92.5 FM" }, year: 2025, place: UB, brands: [], category: "broadcast" },
];

export const events = [
  { id: 1, title: "Experience the ARRI", year: 2022 },
  { id: 2, title: "Ross Broadcast System video event", year: 2022 },
  { id: 3, title: "GSS Pro Audio", year: 2022 },
  { id: 4, title: "Sennheiser & Neumann technical seminar", year: 2023 },
  { id: 5, title: "GSS Audio Event", year: 2024 },
  { id: 6, title: "Culture and Arts Expo", year: 2024 },
  { id: 7, title: "Sennheiser technical seminar", year: 2024 },
  { id: 8, title: "Playtime", year: 2025 },
  { id: 9, title: "COP17 | Blue Zone – Action Dome", year: 2026 },
];

// Photos replaced after launch get a new file name, so browsers and the CDN don't keep showing the old one.
const REPLACED = new Set(["project-23", "event-8-1"]);
const named = (base: string) => `/profile/${base}${REPLACED.has(base) ? "-v2" : ""}.jpg`;
/** The year as shown on a card: "2021–2022" for work over several years, "" when unknown. */
export const projectYears = (p: Project) => (p.year ? (p.until ? `${p.year}–${p.until}` : `${p.year}`) : "");

export const projectImage = (id: number) => named(`project-${String(id).padStart(2, "0")}`);
export const eventImage = (id: number, n: 1 | 2 | 3) => named(`event-${id}-${n}`);

/** The Sennheiser showroom: address and opening hours (Dec 2026). */
export const showroom = {
  address: {
    mn: "Central Tower, 2 давхар, 209 тоот, Sennheiser Showroom",
    en: "Central Tower, 2nd floor, room 209, Sennheiser Showroom",
  },
  hours: [
    { days: { mn: "Даваа – Баасан", en: "Mon – Fri" }, time: "10:00 – 20:00" },
    { days: { mn: "Амралтын өдрүүд", en: "Weekends" }, time: "11:00 – 20:00" },
  ],
  map: "https://maps.app.goo.gl/mGDx6jcQjPDRaTHZ6",
  /** Google Maps embed (Share → Embed a map): pinned to the place itself, needs no API key. */
  embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1336.9680871067517!2d106.91892290451145!3d47.91827242363109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96924692cd356f%3A0xa17bb4dc949702e5!2sCentral%20Tower%20Ulaanbaatar!5e0!3m2!1sen!2smn!4v1797481781449!5m2!1sen!2smn",
};

/** The office (UB Platinum) on a map. */
export const office = {
  map: "https://maps.app.goo.gl/NJCa7jvCm8TFcHxdA",
  embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1337.0836584317324!2d106.87300394152625!3d47.91379992685955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96930347d8f6e5%3A0xf550ff1c33a49c05!2z0KPQkSDQv9C70LDRgtC40L3Rg9C8!5e0!3m2!1sen!2smn!4v1797481750691!5m2!1sen!2smn",
};
