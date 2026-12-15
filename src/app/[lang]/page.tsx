import Link from "next/link";
import { company, type Locale, type Text } from "@/content/site";
import { basePath, href, t } from "@/lib/i18n";
import { contact, projects, projectImage } from "@/content/profile";
import { brandGroups } from "@/content/brands";
import HeroSlider from "@/components/HeroSlider";
import InquiryForm from "@/components/InquiryForm";

// Design A home page (approved by the director, Dec 2026).
const T = {
  stats: [
    { n: "2015", l: { mn: "GSS байгуулагдсан", en: "GSS founded" } },
    { n: "2018", l: { mn: "Sennheiser-ийн онцгой эрхт түнш", en: "Exclusive Sennheiser partner" } },
    { n: "20+", l: { mn: "Албан ёсны түнш брэнд", en: "Official partner brands" } },
    { n: "5", l: { mn: "Шийдлийн чиглэл", en: "Solution areas" } },
  ],
  newsH: { mn: "Шинэ мэдээ", en: "What's new" },
  allNews: { mn: "Бүх мэдээ", en: "All news" },
  solutionsH: { mn: "Шийдлүүд", en: "Solutions" },
  allSolutions: { mn: "Бүх шийдэл", en: "All solutions" },
  projectsH: { mn: "Онцлох төслүүд", en: "Featured projects" },
  allProjects: { mn: "Бүх төсөл", en: "All projects" },
  clientsH: { mn: "Бидэнтэй хамтрагч байгууллагууд", en: "Organisations we work with" },
  brandsH: { mn: "Хамтрагч брэндүүд", en: "Partner brands" },
  allBrands: { mn: "Бүх брэнд", en: "All brands" },
  toolsH: { mn: "Төлөвлөх хэрэгсэл", en: "Planning tools" },
  toolsLead: { mn: "Худалдан авахаасаа өмнө хэмжээ, тоо ширхэг, зай тооцоогоо өөрөө хийгээд үзээрэй.", en: "Work out sizes, quantities and distances yourself before you buy." },
  ledT: { mn: "LED тооцоолуур", en: "LED calculator" },
  ledD: { mn: "Дэлгэцийн хэмжээ, pixel pitch, модулийн тоо, үзэх зай.", en: "Screen size, pixel pitch, cabinet count and viewing distance." },
  contactH: { mn: "Таны төсөлд бид туслая", en: "Let us help with your project" },
  contactLead: { mn: "Хүсэлтээ үлдээвэл манай инженер ажлын 1 өдрийн дотор эргэн холбогдоно.", en: "Leave a request and one of our engineers will get back to you within one working day." },
  sales: { mn: "Борлуулалт", en: "Sales" },
  email: { mn: "И-мэйл", en: "Email" },
  address: { mn: "Хаяг", en: "Address" },
} satisfies Record<string, unknown>;

const NEWS: { img?: string; pos?: string; contain?: boolean; k: Text; title: Text; d: Text; href: string | string[] }[] = [
  { img: "/products/m5-banner-1280.webp", pos: "78% 50%", k: { mn: "Шинэ бүтээгдэхүүн", en: "New product" }, title: { mn: "Sennheiser MOMENTUM 5 Wireless", en: "Sennheiser MOMENTUM 5 Wireless" }, d: { mn: "8 микрофонтой ANC, 57 цаг хүртэл, сольж болох батарей.", en: "8-mic ANC, up to 57 hours, replaceable battery." }, href: "https://globalstore.mn/t/audio/headphones" },
  { img: "/products/bmd-switch-820-800.webp", contain: true, k: { mn: "Шинэ технологи", en: "New technology" }, title: { mn: "Blackmagic Ethernet Switch 820", en: "Blackmagic Ethernet Switch 820" }, d: { mn: "SMPTE-2110 IP видеоны 100G свитч.", en: "A 100G switch for SMPTE-2110 IP video." }, href: ["contact"] },
  { img: "/profile/event-8-1.jpg", pos: "50% 50%", k: { mn: "2025 · Арга хэмжээ", en: "2025 · Event" }, title: { mn: "Playtime 2025", en: "Playtime 2025" }, d: { mn: "GSS-ийн тайз, дуу, гэрлийн шийдэл.", en: "Stage, sound and lighting by GSS." }, href: ["news"] },
  { k: { mn: "2025", en: "2025" }, title: { mn: "GSS 10 жилийн ой", en: "GSS turns 10" }, d: { mn: "Мэргэжлийн дуу, дүрсний салбарт 10 жил.", en: "Ten years in professional audio-visual." }, href: ["about"] },
];

const SOL: { group: string; path: string[]; title: string; d: Text; img: string; big?: boolean }[] = [
  { group: "PRO AV", path: ["solutions", "proav", "broadcast-video-production"], title: "Broadcast and Film", d: { mn: "Телевиз, студи, кино үйлдвэрлэлийн мэргэжлийн тоног төхөөрөмж ба систем", en: "Professional equipment and systems for TV, studios and film" }, img: "/profile/project-01.jpg", big: true },
  { group: "PRO AV", path: ["solutions", "proav", "professional-audio"], title: "Professional Audio Solutions", d: { mn: "Спикер систем, микрофон, студийн тоног төхөөрөмж", en: "Speaker systems, microphones and studio equipment" }, img: "/profile/event-3-1.jpg", big: true },
  { group: "CORPORATE", path: ["solutions", "corporate", "displays-led-projection"], title: "Visual Display Solutions", d: { mn: "LED дэлгэц, проекц, мэдээллийн дэлгэц", en: "LED screens, projection and signage" }, img: "/profile/project-05.jpg" },
  { group: "CORPORATE", path: ["solutions", "corporate", "lighting"], title: "Professional Lighting Solutions", d: { mn: "Концерт, театр, студи, кино зураг авалтын гэрэлтүүлэг", en: "Lighting for concerts, theatre, studios and film" }, img: "/profile/project-09.jpg" },
  { group: "CORPORATE", path: ["solutions", "corporate", "conference-rooms"], title: "Conference Room Solutions", d: { mn: "Хурлын өрөө, дуу өсгөлт, зарлан мэдээлэх систем", en: "Meeting rooms, sound reinforcement and public address" }, img: "/profile/project-22.jpg" },
];

const CLIENTS: Text[] = [
  { mn: "МҮОНРТ", en: "MNB" }, { mn: "Сентрал ТВ", en: "Central TV" }, { mn: "Bloomberg TV Mongolia", en: "Bloomberg TV Mongolia" }, { mn: "Тэнгэр ТВ", en: "Tenger TV" },
  { mn: "UBS", en: "UBS" }, { mn: "Дэлхийн банк", en: "World Bank" }, { mn: "Улсын Дээд шүүх", en: "Supreme Court" }, { mn: "Төрийн ордон", en: "Government Palace" },
  { mn: "Чингис хааны үндэсний музей", en: "Chinggis Khaan National Museum" }, { mn: "МУИС", en: "National University of Mongolia" }, { mn: "Premier Sports Network", en: "Premier Sports Network" },
];

const FEATURED = [15, 25, 14];
const brands = brandGroups.flatMap((g) => g.brands);

function Head({ title, more, lang }: { title: Text; more?: { label: Text; to: string[] }; lang: Locale }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
      <h2 className="text-[28px] font-semibold md:text-[33px]">{t(title, lang)}</h2>
      {more && (
        <Link href={href(lang, more.to)} className="font-semibold text-accent">
          {t(more.label, lang)} →
        </Link>
      )}
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const wrap = "mx-auto w-full max-w-[80rem] px-5 md:px-8";

  return (
    <>
      <HeroSlider lang={lang} />

      {/* Stats */}
      <section className="border-y border-line">
        <div className={`${wrap} grid grid-cols-2 gap-6 py-9 md:grid-cols-4`}>
          {T.stats.map((s) => (
            <div key={s.n}>
              <div className="font-display text-[31px] font-semibold">{s.n}</div>
              <div className="text-sm text-steel">{t(s.l, lang)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* News */}
      <section className={`${wrap} pt-24`}>
        <Head title={T.newsH} more={{ label: T.allNews, to: ["news"] }} lang={lang} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NEWS.map((x) => {
            const inner = (
              <>
                {x.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={basePath + x.img} alt="" loading="lazy" className={`block aspect-[4/3] w-full ${x.contain ? "bg-[#eef1f4] object-contain px-5 mix-blend-normal" : "bg-[#0c1016] object-cover"}`} style={{ objectPosition: x.pos }} />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-[linear-gradient(135deg,#0077b6,#062c4a)]">
                    <span className="font-display text-[75px] font-semibold tracking-tight text-white">10</span>
                  </div>
                )}
                <div className="p-5">
                  <p className="text-[13px] font-semibold text-accent">{t(x.k, lang)}</p>
                  <h3 className="mt-1.5 text-[19px] font-semibold leading-snug">{t(x.title, lang)}</h3>
                  <p className="mt-1.5 text-sm text-steel">{t(x.d, lang)}</p>
                </div>
              </>
            );
            const c = "block overflow-hidden rounded-[14px] border border-line bg-surface transition-colors hover:border-white/25";
            return typeof x.href === "string" ? (
              <a key={x.title.en} href={x.href} target="_blank" rel="noopener noreferrer" className={c}>
                {inner}
              </a>
            ) : (
              <Link key={x.title.en} href={href(lang, x.href)} className={c}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Solutions */}
      <section className={`${wrap} pt-24`}>
        <Head title={T.solutionsH} more={{ label: T.allSolutions, to: ["solutions"] }} lang={lang} />
        {(["PRO AV", "CORPORATE"] as const).map((g) => (
          <div key={g} className="mt-8 first:mt-0">
            <p className="mb-3.5 text-[13px] font-semibold tracking-[0.18em] text-steel">{g}</p>
            <div className={`grid gap-4 ${g === "PRO AV" ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
              {SOL.filter((s) => s.group === g).map((s) =>
                s.big ? (
                  <Link key={s.title} href={href(lang, s.path)} className="group relative block min-h-[340px] overflow-hidden rounded-[14px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={basePath + s.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,13,0)_30%,rgba(7,9,13,.92)_100%)]" />
                    <div className="absolute inset-x-7 bottom-6">
                      <h3 className="text-[22px] font-semibold md:text-[25px]">{s.title}</h3>
                      <p className="mt-2 text-[15px] text-[#c9d1da]">{t(s.d, lang)}</p>
                    </div>
                  </Link>
                ) : (
                  <Link key={s.title} href={href(lang, s.path)} className="block overflow-hidden rounded-[14px] border border-line bg-surface transition-colors hover:border-white/25">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={basePath + s.img} alt="" loading="lazy" className="block aspect-video w-full object-cover" />
                    <div className="px-6 pb-6 pt-5">
                      <h3 className="text-[19px] font-semibold">{s.title}</h3>
                      <p className="mt-2 text-[15px] text-steel">{t(s.d, lang)}</p>
                    </div>
                  </Link>
                ),
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Featured projects */}
      <section className={`${wrap} pt-24`}>
        <Head title={T.projectsH} more={{ label: T.allProjects, to: ["projects"] }} lang={lang} />
        <div className="grid gap-5 md:grid-cols-3">
          {FEATURED.map((id) => {
            const p = projects.find((x) => x.id === id)!;
            return (
              <Link key={id} href={href(lang, ["projects"])} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={basePath + projectImage(id)} alt="" loading="lazy" className="block aspect-video w-full rounded-xl object-cover" />
                <p className="mt-4 text-[13px] font-semibold text-accent">{p.year}</p>
                <h3 className="mt-1 text-[19px] font-semibold group-hover:text-accent">{p.customer?.[lang]}</h3>
                <p className="mt-1 text-[15px] text-steel">{p.name[lang]}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Clients and brands */}
      <section className={`${wrap} pt-20`}>
        <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-steel">{t(T.clientsH, lang)}</p>
        <div className="brand-marquee">
          <div className="brand-marquee-track" style={{ animationDuration: "40s" }}>
            {[0, 1].map((c) => (
              <ul key={c} aria-hidden={c === 1 ? true : undefined} className="flex shrink-0 items-center">
                {CLIENTS.map((x) => (
                  <li key={x.en} className="whitespace-nowrap border-l border-white/10 px-7 font-display text-[22px] font-semibold text-[#c9d1da]">
                    {t(x, lang)}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
      <section className={`${wrap} pt-12`}>
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-steel">{t(T.brandsH, lang)}</p>
          <Link href={href(lang, ["partners"])} className="text-sm font-semibold text-accent">
            {t(T.allBrands, lang)} →
          </Link>
        </div>
        <BrandMarquee />
      </section>

      {/* Tools: only the LED calculator for now */}
      <section className={`${wrap} pt-24`} id="tools">
        <h2 className="text-[28px] font-semibold md:text-[33px]">{t(T.toolsH, lang)}</h2>
        <p className="mb-9 mt-3 max-w-[620px] text-steel">{t(T.toolsLead, lang)}</p>
        <Link href={href(lang, ["led-calculator"])} className="block max-w-[560px] rounded-[14px] border border-line bg-surface p-7 transition-colors hover:border-white/25">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7cc6ff" strokeWidth="1.6" aria-hidden="true">
            <rect x="3" y="4" width="18" height="12" rx="1" />
            <path d="M3 8h18M3 12h18M9 4v12M15 4v12M12 16v4M8 20h8" />
          </svg>
          <h3 className="mt-4 text-[21px] font-semibold">{t(T.ledT, lang)}</h3>
          <p className="mt-1.5 text-[15px] text-steel">{t(T.ledD, lang)}</p>
        </Link>
      </section>

      {/* Contact */}
      <section className={`${wrap} py-24`} id="contact">
        <div className="flex flex-wrap gap-12 rounded-[20px] border border-line bg-surface p-7 md:p-14">
          <div className="min-w-0 flex-[1_1_340px]">
            <h2 className="text-[28px] font-semibold leading-tight md:text-[31px]">{t(T.contactH, lang)}</h2>
            <p className="mb-7 mt-4 text-[#b6c0cc]">{t(T.contactLead, lang)}</p>
            <dl className="space-y-3.5">
              <div>
                <dt className="text-[15px] text-steel">{t(T.sales, lang)}</dt>
                {contact.phones.map((p) => (
                  <dd key={p.tel} className="text-lg font-semibold">
                    <a href={`tel:${p.tel}`}>{p.text}</a>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="text-[15px] text-steel">{t(T.email, lang)}</dt>
                <dd className="text-lg font-semibold">
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-[15px] text-steel">{t(T.address, lang)}</dt>
                <dd className="text-[15px]">{lang === "mn" ? contact.addressMn : contact.address}</dd>
              </div>
            </dl>
          </div>
          <div className="min-w-0 flex-[1_1_460px]">
            <InquiryForm lang={lang} compact />
          </div>
        </div>
      </section>
      <span className="hidden">{company.short}</span>
    </>
  );
}

function BrandMarquee() {
  return (
    <div className="brand-marquee">
      <div className="brand-marquee-track" style={{ animationDuration: "60s" }}>
        {[0, 1].map((c) => (
          <ul key={c} aria-hidden={c === 1 ? true : undefined} className="flex shrink-0 items-center">
            {brands.map((b) => (
              <li key={b.name} className="flex h-16 items-center px-9">
                {b.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`${basePath}/brands/${b.logo}`} alt={c === 1 ? "" : b.name} className="brand-on-dark max-h-[30px] max-w-[140px] object-contain" />
                ) : (
                  <span className="whitespace-nowrap font-display text-xl font-bold text-[#c9d1da]">{b.name}</span>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
