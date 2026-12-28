import { Reveal, RevealGroup, RevealItem } from "@/components/MotionPrimitives";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import type { Locale, Text } from "@/content/site";
import { basePath, href, t } from "@/lib/i18n";
import { contact, eventImage, events, office, projectImage, projects, projectYears, showroom, solutionText, type SolutionKey } from "@/content/profile";
import { brandGroups } from "@/content/brands";
import InquiryForm from "@/components/InquiryForm";
import { Crumbs, FormPanel, Kicker, wrap } from "@/components/DesignA";

// Design A: solution detail, partner brands, showroom, news and contact pages.

const SOL: Record<SolutionKey, { name: string; group: string; path: string[]; img: string; img2: string }> = {
  broadcast: { name: "Broadcast and Film", group: "Pro AV", path: ["solutions", "proav", "broadcast-video-production"], img: "/photos/sol-broadcast.webp", img2: "/profile/project-06.jpg" },
  audio: { name: "Professional Audio Solutions", group: "Pro AV", path: ["solutions", "proav", "professional-audio"], img: "/photos/sol-audio.webp", img2: "/profile/project-18.jpg" },
  display: { name: "Visual Display Solutions", group: "Corporate", path: ["solutions", "corporate", "displays-led-projection"], img: "/profile/project-23-v2.jpg", img2: "/profile/project-11.jpg" },
  lighting: { name: "Professional Lighting Solutions", group: "Corporate", path: ["solutions", "corporate", "lighting"], img: "/photos/sol-lighting.webp", img2: "/profile/event-8-1-v2.jpg" },
  conference: { name: "Conference Room Solutions", group: "Corporate", path: ["solutions", "corporate", "conference-rooms"], img: "/profile/project-22.jpg", img2: "/profile/project-07.jpg" },
};
const ORDER: SolutionKey[] = ["broadcast", "audio", "display", "conference"];
const WORK: Text[] = [
  { mn: "Системийн зураг төсөл", en: "System design" },
  { mn: "Тоног төхөөрөмжийн интеграц", en: "Equipment integration" },
  { mn: "Техникийн зөвлөгөө", en: "Technical consultation" },
  { mn: "Суурилуулалт", en: "Installation" },
  { mn: "Борлуулалтын дараах үйлчилгээ", en: "After-sales service" },
];
const allBrands = brandGroups.flatMap((g) => g.brands);
const brandByName = (n: string) => allBrands.find((b) => b.name === n);

const host = (u: string) => u.replace(/^https?:\/\/(www\.|global\.)?/, "").split("/")[0];

function BrandTile({ name }: { name: string }) {
  return (
    <div className="flex h-[110px] items-center justify-center rounded-xl border border-line bg-surface px-4">
      <BrandMark name={name} />
    </div>
  );
}

function BrandMark({ name }: { name: string }) {
  const b = brandByName(name);
  return b ? <BrandLogo b={b} /> : <span className="font-display text-[17px] font-semibold text-[#cfd6de]">{name}</span>;
}

function PartnerTile({ b }: { b: { name: string; site: string } }) {
  const inner = (
    <>
      <div className="flex flex-1 items-center justify-center px-5">
        <BrandMark name={b.name} />
      </div>
      <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5 text-[12px] text-steel">
        <span className="truncate">{b.site ? host(b.site) : b.name}</span>
        {b.site && <span className="text-accent opacity-0 transition group-hover:opacity-100">↗</span>}
      </div>
    </>
  );
  const cls = "group flex h-[124px] flex-col sm:h-[148px] overflow-hidden rounded-[14px] border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-[#141a23]";
  return b.site ? (
    <a href={b.site} target="_blank" rel="noopener noreferrer" title={b.name} className={cls}>{inner}</a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function ProjectCard({ id, lang }: { id: number; lang: Locale }) {
  const p = projects.find((x) => x.id === id)!;
  return (
    <Link href={href(lang, ["projects"])} className="group block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={basePath + projectImage(p.id)} alt="" loading="lazy" className="block aspect-[16/10] w-full rounded-xl object-cover" />
      <p className="mb-1 mt-4 text-[13px] font-semibold text-accent">{projectYears(p)}</p>
      <h3 className="text-[19px] font-semibold group-hover:text-accent">{p.customer?.[lang] ?? p.name[lang]}</h3>
      <p className="mt-1 text-[15px] text-steel">{p.name[lang]}</p>
    </Link>
  );
}

/* ------------------------------------------------------------------ Solution detail */

export function SolutionDetailPage({ k, lang }: { k: SolutionKey; lang: Locale }) {
  const s = SOL[k];
  const txt = solutionText[k];
  const related = projects.filter((p) => p.category === k).sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  return (
    <>
      <section className="relative -mt-px flex min-h-[560px] items-end">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={basePath + s.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="ah-ledgrid absolute inset-0 bg-[rgb(7_9_13/0.5)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,13,.2),rgba(7,9,13,.96))]" />
        <div className={`${wrap} relative pb-16`}>
          <Crumbs lang={lang} items={[{ label: { mn: "Шийдлүүд", en: "Solutions" }, to: ["solutions"] }, { label: { mn: s.group, en: s.group } }]} />
          <h1 className="text-[36px] font-semibold leading-[1.12] md:text-[56px]">{s.name}</h1>
          <p className="mt-5 max-w-[760px] text-lg text-[#e4e9ef]">{txt.paragraphs[lang][0]}</p>
        </div>
      </section>

      <section className={`${wrap} pt-24`}>
        <Reveal>
          <Kicker>{lang === "mn" ? "Бидний хийдэг ажил" : "What we do"}</Kicker>
        </Reveal>
        <div className="flex flex-wrap gap-14">
          <Reveal className="min-w-0 flex-[1_1_520px]">
            {txt.paragraphs[lang].slice(1).map((p, i) => (
              <p key={i} className="mb-4 text-[17px] text-steel">
                {p}
              </p>
            ))}
          </Reveal>
          <RevealGroup as="ol" className="min-w-0 flex-[1_1_380px]">
            {WORK.map((w, i) => (
              <RevealItem as="li" stretch={false} key={w.en} className="flex items-baseline gap-[18px] border-b border-white/10 py-4">
                <span className="font-display font-semibold text-accent">0{i + 1}</span>
                <span className="font-display text-[19px] font-semibold">{t(w, lang)}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className={`${wrap} pt-24`}>
        <Reveal>
          <Kicker>{lang === "mn" ? "Брэндүүд" : "Brands"}</Kicker>
        </Reveal>
        <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {txt.brands.map((b) => (
            <RevealItem key={b}>
              <BrandTile name={b} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {related.length > 0 && (
        <section className={`${wrap} pt-24`}>
          <Reveal>
            <Kicker>{lang === "mn" ? "Хэрэгжүүлсэн төслүүд" : "Projects delivered"}</Kicker>
          </Reveal>
          <RevealGroup className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 6).map((p) => (
              <RevealItem key={p.id}>
                <ProjectCard id={p.id} lang={lang} />
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      )}

      <section className={`${wrap} pt-24`}>
        <Reveal>
          <Kicker>{lang === "mn" ? "Бусад шийдэл" : "Other solutions"}</Kicker>
        </Reveal>
        <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER.filter((x) => x !== k).map((x) => (
            <RevealItem key={x}>
            <Link href={href(lang, SOL[x].path)} className="block rounded-[14px] border border-line bg-surface px-6 py-[22px] transition-colors hover:border-white/25">
              <p className="mb-1.5 text-xs uppercase tracking-[0.14em] text-steel">{SOL[x].group}</p>
              <span className="font-display text-[19px] font-semibold">{SOL[x].name} →</span>
            </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <FormPanel lang={lang} title={{ mn: "Шийдлийн зөвлөгөө авах", en: "Get advice on this solution" }} lead={{ mn: "Хэрэгцээгээ бичээд үлдээгээрэй. Манай борлуулалтын инженер ажлын 1 өдрийн дотор холбогдоно.", en: "Tell us what you need. A sales engineer will contact you within one working day." }} />
    </>
  );
}

/* ------------------------------------------------------------------ Partners */

const gid = (en: string) => en.toLowerCase().replace(/[^a-z]+/g, "-");

export function PartnersPage({ lang }: { lang: Locale }) {
  const total = brandGroups.reduce((n, g) => n + g.brands.length, 0);
  return (
    <>
      <section className={`${wrap} pt-16 md:pt-20`}>
        <Crumbs lang={lang} items={[{ label: { mn: "Хамтрагч брэндүүд", en: "Partner brands" } }]} />
        <h1 className="text-[36px] font-semibold leading-[1.12] md:text-[47px]">{lang === "mn" ? "Хамтрагч брэндүүд" : "Partner brands"}</h1>
        <p className="mt-5 max-w-[700px] text-lg text-steel">
          {lang === "mn"
            ? `Дэлхийн тэргүүлэгч ${total} брэндийг Монголд албан ёсоор төлөөлдөг.`
            : `We officially represent ${total} leading brands in Mongolia.`}
        </p>
        <nav className="mt-8 flex flex-wrap gap-2">
          {brandGroups.map((g) => (
            <a key={g.title.en} href={`#${gid(g.title.en)}`} className="nav-pill rounded-full border border-line px-4 py-2 text-[14px] text-[#c9d1da]">
              {t(g.title, lang)} <span className="ml-1 text-steel">{g.brands.length}</span>
            </a>
          ))}
        </nav>
      </section>
      {brandGroups.map((g, i) => (
        <section key={g.title.en} id={gid(g.title.en)} className={`${wrap} scroll-mt-28 pt-16`}>
          <Reveal className="mb-6 flex items-center gap-4">
            <span className="font-display text-[13px] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="flex-1 text-[20px] font-semibold sm:flex-none sm:text-[22px]">{t(g.title, lang)}</h2>
            <span className="hidden h-px flex-1 bg-white/10 sm:block" />
            <span className="whitespace-nowrap text-sm text-steel">
              {g.brands.length} {lang === "mn" ? "брэнд" : "brands"}
            </span>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {g.brands.map((b) => (
              <RevealItem key={b.name}>
                <PartnerTile b={b} />
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      ))}
      <FormPanel lang={lang} title={{ mn: "Брэндийн талаар асуух", en: "Ask about a brand" }} lead={{ mn: "Хэрэгцээгээ бичээд үлдээгээрэй. Манай борлуулалтын инженер ажлын 1 өдрийн дотор холбогдоно.", en: "Tell us what you need. A sales engineer will contact you within one working day." }} />
    </>
  );
}

/* ------------------------------------------------------------------ Showroom */

function Slot({ label, ratio = "4 / 3" }: { label: string; ratio?: string }) {
  return (
    <div className="flex w-full items-center justify-center rounded-[14px] bg-surface text-sm text-steel" style={{ aspectRatio: ratio }}>
      {label}
    </div>
  );
}
const MAP = showroom.map;

function MapFrame({ src, title, ratio = "16 / 9" }: { src: string; title: string; ratio?: string }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-surface" style={{ aspectRatio: ratio }}>
      <iframe src={src} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full border-0" allowFullScreen />
    </div>
  );
}

function Hours({ lang }: { lang: Locale }) {
  return (
    <span className="block space-y-0.5">
      {showroom.hours.map((h) => (
        <span key={h.time + h.days.en} className="flex flex-wrap gap-x-3">
          <span className="min-w-[180px] font-normal text-[#c9d1da]">{t(h.days, lang)}</span>
          <span>{h.time}</span>
        </span>
      ))}
    </span>
  );
}

function Location({ lang }: { lang: Locale }) {
  const row = (k: Text, v: React.ReactNode) => (
    <div className="border-b border-white/10 py-4 last:border-0">
      <div className="text-[13px] text-steel">{t(k, lang)}</div>
      <div className="mt-1 text-lg font-semibold">{v}</div>
    </div>
  );
  return (
    <div className="flex flex-wrap items-stretch gap-10">
      <div className="flex min-w-0 flex-[1_1_340px] flex-col">
        {row({ mn: "Хаяг", en: "Address" }, t(showroom.address, lang))}
        {row({ mn: "Цагийн хуваарь", en: "Opening hours" }, <Hours lang={lang} />)}
        {row({ mn: "Холбоо барих", en: "Contact" }, `${contact.phones[0].text} · ${contact.email}`)}
        <a href={MAP} target="_blank" rel="noopener noreferrer" className="soft-btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold mt-4 self-start">
          {lang === "mn" ? "Google Maps-аас чиглэл авах" : "Directions in Google Maps"} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="min-w-0 flex-[2_1_560px]">
        <MapFrame src={showroom.embed} title={lang === "mn" ? "Шоурүмын байршил — Central Tower" : "Showroom location — Central Tower"} />
      </div>
    </div>
  );
}

function Photo({ src, alt, ratio = "4 / 3", className = "", pos }: { src: string; alt: string; ratio?: string; className?: string; pos?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${basePath}${src}`} alt={alt} loading="lazy" className={`block w-full rounded-[14px] border border-line object-cover ${className}`} style={{ aspectRatio: ratio, objectPosition: pos }} />
  );
}

export function ShowroomPage({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  return (
    <>
      <section className={`${wrap} flex flex-wrap items-end gap-12 pt-16 md:pt-20`}>
        <div className="min-w-0 flex-[1_1_520px]">
          <Crumbs lang={lang} items={[{ label: { mn: "Бидний тухай", en: "About us" }, to: ["about"] }, { label: { mn: "Шоурүм", en: "Showroom" } }]} />
          <h1 className="text-[36px] font-semibold leading-[1.12] md:text-[47px]">{mn ? "Шоурүм" : "Showroom"}</h1>
          <p className="mt-5 max-w-[620px] text-lg text-steel">
            {mn ? "Төхөөрөмжийг биечлэн туршиж үзэх боломжтой үзэсгэлэнгийн танхим." : "See and try the equipment in person."}
          </p>
        </div>
      </section>
      <RevealGroup as="section" className={`${wrap} grid gap-4 pt-12 md:grid-cols-3`}>
        <RevealItem className="md:col-span-2">
          <Photo src="/photos/showroom-main.webp" alt={mn ? "Sennheiser шоурүм" : "Sennheiser showroom"} ratio="16 / 10" className="h-full" />
        </RevealItem>
        <RevealItem stretch={false} className="flex flex-col gap-4">
          <Photo src="/photos/showroom-audio.webp" alt={mn ? "Sennheiser, Neumann микрофоны хана" : "Sennheiser and Neumann microphone wall"} ratio="16 / 10" />
          <Photo src="/photos/showroom-studio.webp" alt={mn ? "GSS Audio подкаст студи" : "GSS Audio podcast studio"} ratio="16 / 10" />
        </RevealItem>
      </RevealGroup>
      <section className={`${wrap} pt-24`}>
        <Reveal>
          <Kicker>{mn ? "Шоурүмын зургууд" : "Photos"}</Kicker>
        </Reveal>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { src: "/photos/showroom-g1.webp", alt: mn ? "Шоурүмын танхим" : "Showroom hall" },
            { src: "/photos/showroom-sennheiser-sign.webp", alt: mn ? "Sennheiser тэмдэг" : "Sennheiser sign", pos: "50% 25%" },
            { src: "/photos/showroom-g3.webp", alt: mn ? "Neumann микрофон" : "Neumann microphone" },
            { src: "/photos/showroom-g4.webp", alt: "AMBEO Soundbar" },
          ].map((x) => (
            <RevealItem key={x.src} stretch={false}>
              <Photo src={x.src} alt={x.alt} ratio="4 / 5" pos={"pos" in x ? x.pos : undefined} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
      <section className={`${wrap} py-24`}>
        <Reveal>
          <Kicker>{mn ? "Байршил" : "Location"}</Kicker>
          <Location lang={lang} />
        </Reveal>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ News */

const EVENT_KIND: Record<number, Text> = {
  4: { mn: "Семинар", en: "Seminar" },
  7: { mn: "Семинар", en: "Seminar" },
  6: { mn: "Үзэсгэлэн", en: "Expo" },
};
const EVENT: Text = { mn: "Арга хэмжээ", en: "Event" };

export function NewsPage({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  const list = [...events].sort((a, b) => b.year - a.year || b.id - a.id);
  const [latest, ...rest] = list;
  return (
    <>
      <section className={`${wrap} pt-16 md:pt-20`}>
        <Crumbs lang={lang} items={[{ label: { mn: "Мэдээ, арга хэмжээ", en: "News & events" } }]} />
        <h1 className="text-[36px] font-semibold leading-[1.12] md:text-[47px]">{mn ? "Мэдээ, арга хэмжээ" : "News & events"}</h1>
        <p className="mt-5 max-w-[680px] text-lg text-steel">
          {mn ? "Бидний зохион байгуулсан үзэсгэлэн, семинар, арга хэмжээ." : "Expos, seminars and events we have organised."}
        </p>
      </section>
      <section className={`${wrap} pt-10`}>
        <Reveal className="flex flex-wrap items-center gap-10 overflow-hidden rounded-[18px] border border-line bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={basePath + eventImage(latest.id, 1)} alt="" className="aspect-video w-full min-w-0 flex-[1_1_600px] object-cover" />
          <div className="min-w-0 flex-[1_1_360px] px-8 pb-8 md:py-8 md:pl-0">
            <p className="mb-2.5 text-[13px] font-semibold text-accent">
              {mn ? "ХАМГИЙН СҮҮЛД" : "LATEST"} · {latest.year} · {t(EVENT_KIND[latest.id] ?? EVENT, lang)}
            </p>
            <h2 className="text-[31px] font-semibold">{latest.title}</h2>
          </div>
        </Reveal>
      </section>
      <section className={`${wrap} pt-20`}>
        <Reveal>
          <Kicker>{mn ? "Шинэ бүтээгдэхүүн" : "New products"}</Kicker>
        </Reveal>
        <RevealGroup className="grid gap-5 md:grid-cols-2">
          <RevealItem>
          <a href="https://globalstore.mn/t/audio/headphones" target="_blank" rel="noopener noreferrer" className="group block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${basePath}/products/m5-banner-1280.webp`} alt="" loading="lazy" className="block aspect-video w-full rounded-2xl object-cover object-[78%_50%]" />
            <p className="mb-1 mt-4 text-[13px] font-semibold text-accent">Sennheiser · {mn ? "Шинэ бүтээгдэхүүн" : "New product"}</p>
            <h3 className="text-[22px] font-semibold group-hover:text-accent">MOMENTUM 5 Wireless</h3>
            <p className="mt-1 text-steel">{mn ? "8 микрофонтой ANC, нэг цэнэглэлтээр 57 хүртэл цаг, сольж болох батарей." : "8-mic ANC, up to 57 hours per charge, replaceable battery."}</p>
          </a>
          </RevealItem>
          <RevealItem>
          <Link href={href(lang, ["contact"])} className="group block">
            <div className="flex aspect-video items-center rounded-2xl bg-[#eef1f4] px-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${basePath}/products/bmd-switch-820-800.webp`} alt="" loading="lazy" className="w-full mix-blend-multiply" />
            </div>
            <p className="mb-1 mt-4 text-[13px] font-semibold text-accent">Blackmagic Design · {mn ? "Шинэ технологи" : "New technology"}</p>
            <h3 className="text-[22px] font-semibold group-hover:text-accent">Blackmagic Ethernet Switch 820</h3>
            <p className="mt-1 text-steel">{mn ? "SMPTE-2110 IP видео сүлжээний 100G свитч." : "A 100G switch for SMPTE-2110 IP video networks."}</p>
          </Link>
          </RevealItem>
        </RevealGroup>
      </section>
      <section className={`${wrap} pb-8 pt-20`}>
        <Reveal>
          <Kicker>{mn ? "Арга хэмжээ, семинар" : "Events and seminars"}</Kicker>
        </Reveal>
        <RevealGroup className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((e) => (
            <RevealItem key={e.id} stretch={false}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={basePath + eventImage(e.id, 1)} alt="" loading="lazy" className="block aspect-[16/10] w-full rounded-2xl object-cover" />
              <p className="mb-1 mt-4 text-[13px] font-semibold text-accent">
                {e.year} · {t(EVENT_KIND[e.id] ?? EVENT, lang)}
              </p>
              <h3 className="text-[19px] font-semibold" lang="en">
                {e.title}
              </h3>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ Contact */

export function ContactPage({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  const row = (k: string, v: React.ReactNode) => (
    <div className="border-b border-white/10 py-[18px]">
      <div className="text-[13px] text-steel">{k}</div>
      <div className="mt-1 text-xl font-semibold">{v}</div>
    </div>
  );
  return (
    <>
      <section className={`${wrap} pt-16 md:pt-20`}>
        <Crumbs lang={lang} items={[{ label: { mn: "Холбоо барих", en: "Contact" } }]} />
        <h1 className="text-[36px] font-semibold leading-[1.12] md:text-[47px]">{mn ? "Холбоо барих" : "Contact"}</h1>
        <p className="mt-5 max-w-[640px] text-lg text-steel">
          {mn ? "Хэрэгцээгээ бичээд үлдээгээрэй. Манай борлуулалтын инженер ажлын 1 өдрийн дотор холбогдоно." : "Tell us what you need. A sales engineer will contact you within one working day."}
        </p>
      </section>
      <section className={`${wrap} flex flex-wrap items-start gap-12 pt-14`}>
        <Reveal className="min-w-0 flex-[1_1_360px]">
          {row(mn ? "Борлуулалт" : "Sales", <a href={`tel:${contact.phones[0].tel}`}>{contact.phones[0].text}</a>)}
          {row(mn ? "Оффис" : "Office", <a href={`tel:${contact.phones[1].tel}`}>{contact.phones[1].text}</a>)}
          {row(mn ? "И-мэйл" : "Email", <a href={`mailto:${contact.email}`}>{contact.email}</a>)}
          {row(mn ? "Хаяг" : "Address", <span className="text-base">{mn ? contact.addressMn : contact.address}</span>)}
          {row(
            mn ? "Шоурүм" : "Showroom",
            <span className="block text-base">
              <span className="mb-2 block">{t(showroom.address, lang)}</span>
              <Hours lang={lang} />
            </span>,
          )}
          <div className="mt-6 flex flex-wrap gap-5">
            <a href="https://globalstore.mn" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent">
              {mn ? "Онлайн дэлгүүр" : "Online store"} ↗
            </a>
            <Link href={href(lang, ["about", "showroom"])} className="font-semibold text-accent">
              {mn ? "Шоурүм" : "Showroom"} →
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 flex-[1.4_1_520px] rounded-[20px] border border-line bg-surface p-7 md:p-10">
          <InquiryForm lang={lang} />
        </Reveal>
      </section>
      <section className={`${wrap} pb-8 pt-16`}>
        <RevealGroup className="grid gap-5 md:grid-cols-2">
          {[
            { k: mn ? "Оффис" : "Office", v: mn ? "UB Platinum, 5 давхар" : "UB Platinum, 5th floor", m: office },
            { k: mn ? "Шоурүм" : "Showroom", v: mn ? "Central Tower, 2 давхар, 209 тоот" : "Central Tower, 2nd floor, room 209", m: showroom },
          ].map((x) => (
            <RevealItem key={x.k} stretch={false}>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <p>
                  <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent">{x.k}</span>
                  <span className="ml-3 text-[15px] text-[#c9d1da]">{x.v}</span>
                </p>
                <a href={x.m.map} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm font-semibold text-accent">
                  {mn ? "Чиглэл авах" : "Directions"} ↗
                </a>
              </div>
              <MapFrame src={x.m.embed} title={`${x.k} — ${x.v}`} ratio="4 / 3" />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
