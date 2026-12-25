import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import type { Locale, Text } from "@/content/site";
import { basePath, href, t } from "@/lib/i18n";
import { approach, approachLead, companyIntro, history, mission, solutionText, vision, type SolutionKey } from "@/content/profile";
import { brandGroups } from "@/content/brands";
import { sennheiserCategories, sennheiserIntro, shopUrl } from "@/content/sennheiser";
import InquiryForm from "@/components/InquiryForm";
import SennheiserShowcase from "@/components/SennheiserShowcase";

// Design A pages that replace the generic page layout: Solutions, About, Sennheiser Hearing.
export const wrap = "mx-auto w-full max-w-[80rem] px-5 md:px-8";

export function Crumbs({ lang, items }: { lang: Locale; items: { label: Text; to?: string[] }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-steel">
      <Link href={href(lang)} className="hover:text-ink">
        {lang === "mn" ? "Нүүр" : "Home"}
      </Link>
      {items.map((x) => (
        <span key={x.label.en}>
          {" / "}
          {x.to ? (
            <Link href={href(lang, x.to)} className="hover:text-ink">
              {t(x.label, lang)}
            </Link>
          ) : (
            t(x.label, lang)
          )}
        </span>
      ))}
    </nav>
  );
}

export function Kicker({ children, color = "text-accent" }: { children: React.ReactNode; color?: string }) {
  return <p className={`mb-3.5 text-[13px] font-semibold uppercase tracking-[0.2em] ${color}`}>{children}</p>;
}

/** Inquiry form in the design A panel, with a heading and lead on the left. */
export function FormPanel({ lang, title, lead }: { lang: Locale; title: Text; lead: Text }) {
  return (
    <section className={`${wrap} py-24`} id="contact">
      <div className="flex flex-wrap gap-12 rounded-[20px] border border-line bg-surface p-7 md:p-14">
        <div className="min-w-0 flex-[1_1_340px]">
          <h2 className="text-[28px] font-semibold leading-tight md:text-[31px]">{t(title, lang)}</h2>
          <p className="mt-4 text-[#b6c0cc]">{t(lead, lang)}</p>
        </div>
        <div className="min-w-0 flex-[1_1_460px]">
          <InquiryForm lang={lang} compact />
        </div>
      </div>
    </section>
  );
}

const allBrands = brandGroups.flatMap((g) => g.brands);
export function BrandMarquee() {
  return (
    <div className="brand-marquee">
      <div className="brand-marquee-track" style={{ animationDuration: "90s" }}>
        {[0, 1].map((c) => (
          <ul key={c} aria-hidden={c === 1 ? true : undefined} className="flex shrink-0 items-center">
            {allBrands.map((b) => (
              <li key={b.name} className="flex h-16 items-center border-l border-white/10 px-8">
                <BrandLogo b={b} size="strip" decorative={c === 1} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Solutions */

const SOLUTIONS: { key: SolutionKey; group: "PRO AV" | "CORPORATE"; name: string; path: string[]; img: string }[] = [
  { key: "broadcast", group: "PRO AV", name: "Broadcast and Film", path: ["solutions", "proav", "broadcast-video-production"], img: "/photos/sol-broadcast.webp" },
  { key: "audio", group: "PRO AV", name: "Professional Audio Solutions", path: ["solutions", "proav", "professional-audio"], img: "/photos/sol-audio.webp" },
  { key: "display", group: "CORPORATE", name: "Visual Display Solutions", path: ["solutions", "corporate", "displays-led-projection"], img: "/photos/hero-stage.webp" },
  { key: "lighting", group: "CORPORATE", name: "Professional Lighting Solutions", path: ["solutions", "corporate", "lighting"], img: "/photos/sol-lighting.webp" },
  { key: "conference", group: "CORPORATE", name: "Conference Room Solutions", path: ["solutions", "corporate", "conference-rooms"], img: "/photos/sol-conference.webp" },
];

export function SolutionsPage({ lang }: { lang: Locale }) {
  let group = "";
  return (
    <>
      <section className={`${wrap} pb-14 pt-16 md:pt-20`}>
        <Crumbs lang={lang} items={[{ label: { mn: "Шийдлүүд", en: "Solutions" } }]} />
        <h1 className="max-w-[900px] text-[36px] font-semibold leading-[1.12] md:text-[47px]">
          {lang === "mn" ? "Мэргэжлийн шийдэл" : "Professional solutions"}
        </h1>
        <div className="mt-9 flex flex-wrap gap-2.5">
          {SOLUTIONS.map((s) => (
            <a key={s.key} href={`#${s.key}`} className="rounded-full border border-white/20 px-[18px] py-2 text-[15px] hover:border-white/60">
              {s.name}
            </a>
          ))}
          <a href="#hearing" className="rounded-full border border-white/20 px-[18px] py-2 text-[15px] hover:border-white/60">
            Sennheiser Hearing
          </a>
        </div>
      </section>
      {SOLUTIONS.map((s, i) => {
        const txt = solutionText[s.key];
        const head =
          s.group !== group ? (
            <div className={`${wrap} pt-12`}>
              <p className="border-t border-white/10 pt-5 text-[13px] font-semibold tracking-[0.2em] text-accent">{s.group}</p>
            </div>
          ) : null;
        group = s.group;
        return (
          <div key={s.key}>
            {head}
            <section id={s.key} className={`${wrap} flex scroll-mt-24 flex-wrap items-center gap-14 py-10 ${i % 2 ? "flex-row-reverse" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={basePath + s.img} alt="" loading="lazy" className="aspect-[4/3] w-full min-w-0 flex-[1_1_480px] rounded-2xl object-cover" />
              <div className="min-w-0 flex-[1_1_480px]">
                <h2 className="mb-5 text-[28px] font-semibold leading-[1.12] md:text-[30px]">{s.name}</h2>
                {txt.paragraphs[lang].map((p, k) => (
                  <p key={k} className={`mb-3.5 ${k === 0 ? "text-[17px] text-[#e4e9ef]" : "text-[15px] text-steel"}`}>
                    {p}
                  </p>
                ))}
                <div className="my-6 flex flex-wrap gap-2">
                  {txt.brands.map((b) => (
                    <span key={b} className="rounded-full border border-white/15 px-3 py-1 text-[13px] text-[#c9d1da]">
                      {b}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-5">
                  <Link href={href(lang, s.path)} className="font-semibold text-accent">
                    {lang === "mn" ? "Дэлгэрэнгүй" : "Learn more"} →
                  </Link>
                  <a href="#contact" className="font-semibold text-steel hover:text-ink">
                    {lang === "mn" ? "Зөвлөгөө авах" : "Get advice"} →
                  </a>
                </div>
              </div>
            </section>
          </div>
        );
      })}
      <section id="hearing" className={`${wrap} scroll-mt-24 pt-16`}>
        <div className="flex flex-wrap items-center overflow-hidden rounded-[20px] border border-line bg-surface">
          <div className="min-w-0 flex-[1_1_460px] px-8 py-12 md:px-14">
            <Kicker>Consumer</Kicker>
            <h2 className="mb-3.5 text-[28px] font-semibold md:text-[30px]">Sennheiser Hearing</h2>
            <p className="mb-6 text-steel">{t(sennheiserIntro.closing, lang)}</p>
            <Link href={href(lang, ["solutions", "sennheiser-hearing"])} className="soft-btn-blue group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-semibold">
              {lang === "mn" ? "Бүтээгдэхүүн үзэх" : "See the products"}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
          {/* Cut-out headphones on the card's own colour, each over a soft light with a floor shadow */}
          <div className="sh-duo flex min-w-0 flex-[1_1_460px] px-4 py-6">
            {[
              { img: "accentum-plus", alt: "Sennheiser ACCENTUM Plus" },
              { img: "hd-800s", alt: "Sennheiser HD 800 S" },
            ].map((x) => (
              <div key={x.img} className="sh-duo-item">
                <span className="sh-cat-floor" aria-hidden="true" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${basePath}/products/${x.img}-cut-800.webp`} alt={x.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <FormPanel
        lang={lang}
        title={{ mn: "Шийдлийн зөвлөгөө авах", en: "Get advice on a solution" }}
        lead={{ mn: "Өрөө, танхим, студийнхээ хэмжээ, зориулалтыг бичээд илгээгээрэй. Инженер тань руу эргэн холбогдоно.", en: "Tell us the size and purpose of your room, hall or studio. An engineer will get back to you." }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ About */

const STEP_COLORS = [
  ["#3aa8ff", "#0077b6"],
  ["#2fd3c4", "#0a8f86"],
  ["#9b7bff", "#5b3fd1"],
  ["#ffb04a", "#d9771b"],
];
const STEP_ICONS = [
  <g key="1">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </g>,
  <g key="2">
    <path d="M3 21l3-1 12-12-2-2L4 18z" />
    <path d="M14 6l2 2" />
    <path d="M3 3h7M3 3v7" />
  </g>,
  <path key="ic3" d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />,
  <g key="3">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="14" width="4" height="6" rx="1.5" />
    <rect x="17" y="14" width="4" height="6" rx="1.5" />
  </g>,
];
const TL_COLORS = ["#3aa8ff", "#2fc4d3", "#2fd3a0", "#9b7bff", "#c77bff", "#ffb04a"];

export function AboutPage({ lang }: { lang: Locale }) {
  const gss = history.filter((h) => parseInt(h.year, 10) >= 2015 && h.era === "gss");
  return (
    <>
      <section className="relative -mt-px flex min-h-[520px] items-end md:min-h-[640px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${basePath}/photos/about-team-marathon.webp`} alt="" className="absolute inset-0 h-full w-full object-cover object-[center_50%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,13,.35),rgba(7,9,13,.95))]" />
        <div className={`${wrap} relative pb-8 md:pb-7`}>
          <Crumbs lang={lang} items={[{ label: { mn: "Бидний тухай", en: "About us" } }]} />
          <h1 className="max-w-[900px] text-[34px] font-semibold leading-[1.12] md:text-[47px]">
            {lang === "mn" ? "2015 оноос мэргэжлийн дуу, дүрсний цогц шийдлийг хүргэж байна" : "Delivering complete audio-visual solutions since 2015"}
          </h1>
        </div>
      </section>

      <section className={`${wrap} pt-20`}>
        <Kicker>{lang === "mn" ? "Бид хэн бэ" : "Who we are"}</Kicker>
        <div className="max-w-[900px]">
          {companyIntro[lang].map((p, k) => (
            <p key={k} className={k === 0 ? "mb-4 text-lg text-[#e4e9ef]" : "text-steel"}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className={`${wrap} grid gap-5 py-16 md:grid-cols-2`}>
        {[
          { k: { mn: "Алсын хараа", en: "Vision" }, v: t(vision, lang), c: "#3aa8ff" },
          { k: { mn: "Эрхэм зорилго", en: "Mission" }, v: mission[lang][0], c: "#2fd3a0" },
        ].map((x) => (
          <div key={x.k.en} className="relative overflow-hidden rounded-2xl border border-line bg-surface p-9 md:p-11">
            <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: x.c }} />
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: x.c }}>{t(x.k, lang)}</p>
            <p className="font-display text-[21px] font-semibold leading-[1.45] text-[#eef2f6] md:text-[24px]">{x.v}</p>
          </div>
        ))}
      </section>

      <section className={`${wrap} pb-24`}>
        <Kicker>{lang === "mn" ? "Бидний ажилладаг зарчим" : "How we work"}</Kicker>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[640px] text-[28px] font-semibold leading-tight md:text-[33px]">
            {lang === "mn" ? "Санаанаас ашиглалт хүртэл 4 алхам" : "Four steps from idea to operation"}
          </h2>
          <p className="max-w-[460px] text-steel">{t(approachLead, lang)}</p>
        </div>
        <div className="mb-6 h-0.5 rounded bg-[linear-gradient(90deg,#3aa8ff,#2fd3c4,#9b7bff,#ffb04a)]" aria-hidden="true" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((s, i) => {
            const [c1, c2] = STEP_COLORS[i];
            return (
              <li key={i} className="relative overflow-hidden rounded-[18px] border border-line bg-surface px-[26px] py-[30px]">
                <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg,${c1},${c2})` }} aria-hidden="true" />
                <div className="absolute -right-[60px] -top-[60px] h-[200px] w-[200px] rounded-full" style={{ background: `radial-gradient(closest-side, ${c1}33, transparent)` }} aria-hidden="true" />
                <div className="relative mb-5 flex items-center justify-between">
                  <span className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-[14px]" style={{ background: `${c1}1f`, border: `1px solid ${c1}55` }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={c1} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {STEP_ICONS[i]}
                    </svg>
                  </span>
                  <span className="bg-clip-text font-display text-[34px] font-semibold leading-none text-transparent" style={{ backgroundImage: `linear-gradient(180deg,${c1},${c2})` }}>
                    0{i + 1}
                  </span>
                </div>
                <h3 className="relative mb-3 text-[19px] font-semibold leading-snug">{t(s.title, lang)}</h3>
                <p className="relative text-[15px] leading-[1.65] text-steel">{t(s.body, lang)}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-[70rem] px-5 pb-10 pt-20 md:px-8">
          <p className="mb-3.5 text-center text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">{lang === "mn" ? "Бидний түүх" : "Our story"}</p>
          <h2 className="mb-14 text-center text-[28px] font-semibold md:text-[33px]">2015–2025</h2>
          <div className="tl">
            <div className="tl-line" aria-hidden="true" />
            <ol>
              {gss.map((h, i) => {
                const c = TL_COLORS[Math.min(TL_COLORS.length - 1, Math.floor((i * TL_COLORS.length) / gss.length))];
                const left = i % 2 === 0;
                return (
                  <li key={`${h.year}-${h.title.en}`} className="tl-row">
                    <div className={`${left ? "tl-l" : "tl-r"} relative overflow-hidden rounded-2xl border border-line bg-surface px-6 py-[22px]`}>
                      <div className="absolute bottom-0 top-0 w-[3px]" style={{ background: c, [left ? "right" : "left"]: 0 }} aria-hidden="true" />
                      <div className="font-display text-[28px] font-semibold leading-tight" style={{ color: c }}>
                        {h.year.replace(", ", "–")}
                      </div>
                      <div className="mb-1.5 mt-2 font-display text-[15px] font-semibold tracking-[0.04em]">{t(h.title, lang)}</div>
                      <div className="text-sm leading-relaxed text-steel">{h.items.map((x) => t(x, lang)).join(" ")}</div>
                    </div>
                    <div className="tl-dot h-[18px] w-[18px] rounded-full border-[3px] bg-[#07090d]" style={{ borderColor: c, boxShadow: `0 0 0 6px ${c}22, 0 0 18px ${c}88` }} aria-hidden="true" />
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${wrap} pt-16`}>
        <h2 className="mb-6 text-[28px] font-semibold md:text-[33px]">{lang === "mn" ? "Хамтран ажилладаг брэндүүд" : "Brands we work with"}</h2>
        <BrandMarquee />
      </section>

      <FormPanel
        lang={lang}
        title={{ mn: "Холбоо барих", en: "Contact" }}
        lead={{ mn: "UB Platinum, 5 давхар, Энхтайвны өргөн чөлөө, Баянгол дүүрэг · +976 7511-5577 · sales@gssgroup.mn", en: "5th floor, UB Platinum, Peace Avenue, Bayangol district · +976 7511-5577 · sales@gssgroup.mn" }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ Sennheiser Hearing */

/** Category photos cut out of their white backgrounds (…-cut-800.webp); the rest are full photos. */
const CUT = new Set(["accentum-plus", "momentum-tw5", "hd-800s"]);

export function SennheiserPage({ lang }: { lang: Locale }) {
  const cats = sennheiserCategories.filter((c) => c.id !== "hearing-solutions");
  return (
    <>
      <SennheiserShowcase lang={lang} />
      <section className={`${wrap} flex flex-wrap gap-14 py-24`}>
        <div className="min-w-0 flex-[1_1_420px]">
          <Kicker color="text-[#69b7ef]">{lang === "mn" ? "Албан ёсны дистрибьютер · 2024 оноос" : "Official distributor · since 2024"}</Kicker>
          <h1 className="text-[32px] font-semibold leading-[1.12] md:text-[41px]">{t(sennheiserIntro.title, lang)}</h1>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          {sennheiserIntro.body[lang].map((p, k) => (
            <p key={k} className={`mb-4 ${k === 0 ? "text-lg text-[#e4e9ef]" : "text-steel"}`}>
              {p}
            </p>
          ))}
          <p className="mt-6 font-display text-[19px] font-semibold">{t(sennheiserIntro.closing, lang)}</p>
        </div>
      </section>

      <section className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${basePath}/products/m5-banner-1280.webp`}
          srcSet={`${basePath}/products/m5-banner-1280.webp 1280w, ${basePath}/products/m5-banner-2560.webp 2560w`}
          sizes="100vw"
          alt="Sennheiser MOMENTUM 5 Wireless — Dolby Atmos"
          loading="lazy"
          className="block aspect-[2560/1124] w-full object-cover"
        />
        <div className="absolute left-5 top-[72%] md:left-[10%]">
          <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="soft-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold">
            {lang === "mn" ? "Онлайн дэлгүүрээс үзэх" : "Shop now"} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="border-t border-line pt-24">
        <div className={wrap}>
          <h2 className="mb-6 text-[28px] font-semibold md:text-[33px]">{t(sennheiserIntro.categoriesTitle, lang)}</h2>
        </div>
        {cats.map((c, i) =>
          c.banner ? (
          <div key={c.id} className={`${wrap} py-10`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/products/${c.banner}-1280.webp`}
              srcSet={`${basePath}/products/${c.banner}-1280.webp 1280w, ${basePath}/products/${c.banner}-2560.webp 2560w`}
              sizes="(min-width: 80rem) 76rem, 100vw"
              alt={`Sennheiser AMBEO ${c.title}`}
              loading="lazy"
              className="block w-full rounded-2xl"
              style={{ aspectRatio: "2560 / 937" }}
            />
            <div className="mt-9 flex flex-wrap gap-x-14 gap-y-4">
              <div className="min-w-0 flex-[1_1_380px]">
                <p className="mb-2.5 font-display font-semibold text-accent">0{i + 1}</p>
                <h3 className="mb-2 text-[27px] font-semibold">{c.title}</h3>
                {c.tagline && <p className="text-lg text-[#e4e9ef]">{t(c.tagline, lang)}</p>}
              </div>
              <div className="min-w-0 flex-[1_1_520px]">
                {c.body[lang].map((p, k) => (
                  <p key={k} className="mb-3 text-steel">
                    {p}
                  </p>
                ))}
                <a href={c.shop ?? shopUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-accent">
                  Shop now ↗
                </a>
              </div>
            </div>
          </div>
          ) : (
          <div key={c.id} className={`${wrap} flex flex-wrap items-center gap-14 py-7 ${i % 2 ? "flex-row-reverse" : ""}`}>
            {c.image ? (
              CUT.has(c.image) ? (
                <div className="sh-cat w-full min-w-0 flex-[1_1_420px]">
                  <span className="sh-cat-floor" aria-hidden="true" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${basePath}/products/${c.image}-cut-800.webp`} alt={c.title} loading="lazy" />
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`${basePath}/products/${c.image}-800.webp`} alt={c.title} loading="lazy" className="aspect-[4/3] w-full min-w-0 flex-[1_1_420px] rounded-2xl object-cover" />
              )
            ) : (
              <div className="relative flex aspect-[4/3] w-full min-w-0 flex-[1_1_420px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_60%,#1d2a3a_0%,#0b0f15_70%)]">
                <span className="font-display text-[44px] font-semibold tracking-[0.32em] text-white/90">AMBEO</span>
                <span className="mt-1 text-sm uppercase tracking-[0.3em] text-steel">{c.title}</span>
                <span className="absolute bottom-[22%] h-[10px] w-[58%] rounded-full bg-gradient-to-r from-[#2a3646] via-[#5a6b80] to-[#2a3646] shadow-[0_18px_40px_rgba(124,198,255,0.25)]" />
              </div>
            )}
            <div className="min-w-0 flex-[1_1_480px]">
              <p className="mb-2.5 font-display font-semibold text-accent">0{i + 1}</p>
              <h3 className="mb-2 text-[27px] font-semibold">{c.title}</h3>
              {c.tagline && <p className="mb-4 text-lg text-[#e4e9ef]">{t(c.tagline, lang)}</p>}
              {c.body[lang].map((p, k) => (
                <p key={k} className="mb-3 text-steel">
                  {p}
                </p>
                )
        )}
              <a href={c.shop ?? shopUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-accent">
                Shop now ↗
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className={`${wrap} pb-8 pt-20`}>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-line bg-surface px-8 py-12 md:px-14">
          <div>
            <h2 className="text-[25px] font-semibold">{lang === "mn" ? "Sennheiser брэндийн бүтээгдэхүүнүүдийг хүргүүлэн аваарай" : "Get Sennheiser products delivered to you"}</h2>
            <p className="mt-2 text-steel">
              {lang === "mn"
                ? "Sennheiser–Sonova Consumer Hearing-ийн албан ёсны дистрибьютерээс баталгаатай худалдан аваарай."
                : "Buy with warranty from the official Sennheiser–Sonova Consumer Hearing distributor."}
            </p>
          </div>
          <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="soft-btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold">
            {lang === "mn" ? "Онлайн дэлгүүр" : "Online store"} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
