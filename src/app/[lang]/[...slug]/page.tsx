import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InquiryForm from "@/components/InquiryForm";
import LedCalculator from "@/components/LedCalculator";
import LiveAudioSolution from "@/components/LiveAudioSolution";
import ConferenceRooms from "@/components/ConferenceRooms";
import SennheiserShowcase from "@/components/SennheiserShowcase";
import SennheiserInfo from "@/components/SennheiserInfo";
import ComingSoon from "@/components/ComingSoon";
import ToolComingSoon from "@/components/ToolComingSoon";
import StageStudio from "@/components/studio/StageStudio";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import LedCalculatorA from "@/components/LedCalculatorA";
import { AboutPage, Crumbs, FormPanel, SennheiserPage, SolutionsPage, wrap } from "@/components/DesignA";
import { ContactPage, NewsPage, PartnersPage, ShowroomPage, SolutionDetailPage } from "@/components/DesignA2";
import ProjectsA from "@/components/ProjectsA";
import { AboutProfile, ContactDetails, EventsList, SolutionProfile } from "@/components/Profile";
import { PartnerBrands } from "@/components/PartnerBrands";
import { solutionPages } from "@/content/profile";
import { findByPath, flatten, locales, redirects, solutionsComingSoon, studioOpen, ui, type Locale, type Text } from "@/content/site";
import { basePath, href, t } from "@/lib/i18n";

const isStaging = process.env.NEXT_PUBLIC_STAGING === "1";

export function generateStaticParams() {
  const old = Object.keys(redirects).map((k) => k.split("/"));
  return locales.flatMap((lang) => [...flatten().map((f) => f.path), ...old].map((slug) => ({ lang, slug })));
}

type Props = { params: Promise<{ lang: Locale; slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (redirects[slug.join("/")]) return { robots: { index: false } };
  const f = findByPath(slug);
  if (!f) return {};
  return { title: t(f.node.title, lang), description: t(f.node.summary, lang) || undefined };
}

const solutionContent: Text = {
  mn: "Шийдлийн тайлбар, бүтээгдэхүүний жагсаалт — Борлуулалт/Маркетинг",
  en: "Solution text and product list — Sales/Marketing",
};

const formPages = new Set(["contact"]);

// Solution pages that stay open while the rest show "Coming soon": Sennheiser Hearing, and the
// meeting-room planner, which the Planning tools menu links to.
const stillOpen = new Set(["solutions/sennheiser-hearing", "solutions/corporate/conference-rooms"]);

// Pages that carry their own quote button; the generic band below would repeat it.
const ownCta = new Set([
  "studio",
  "led-calculator",
  "solutions/proav/professional-audio",
  "solutions/corporate/conference-rooms",
  "solutions/sennheiser-hearing",
]);

/** A page that moved in the Dec 2026 menu change: static HTML redirect (works on GitHub Pages). */
function Moved({ to, lang }: { to: string; lang: Locale }) {
  const url = basePath + to;
  return (
    <section className="container-site py-16">
      <meta httpEquiv="refresh" content={`0; url=${url}`} />
      <link rel="canonical" href={url} />
      <p className="text-steel">
        {lang === "mn" ? "Энэ хуудас шинэ хаяг руу шилжсэн: " : "This page has moved: "}
        <a href={url} className="font-semibold text-accent hover:underline">
          {url}
        </a>
      </p>
    </section>
  );
}

/** Shown at /studio while the 3D stage planner is closed. */
function StudioClosed({ lang }: { lang: Locale }) {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="rounded-lg border border-line bg-surface p-6 md:p-10">
        <p className="text-xl font-bold">
          {lang === "mn" ? "Тайзны 3D төлөвлөгчийг шинэчилж байна." : "We are updating the 3D stage planner."}
        </p>
        <p className="mt-2 text-steel measure">
          {lang === "mn"
            ? "Удахгүй дахин нээгдэнэ. Тэр хүртэл LED тооцоолуурыг ашиглах эсвэл манай инженертэй холбогдоорой."
            : "It will be back soon. Meanwhile, try the LED calculator or talk to one of our engineers."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={href(lang, ["led-calculator"])} className="rounded-md border border-line px-5 py-3 font-semibold hover:border-accent">
            {lang === "mn" ? "LED тооцоолуур" : "LED calculator"}
          </Link>
          <Link href={href(lang, ["contact"])} className="rounded-md bg-brand px-5 py-3 font-semibold text-white hover:brightness-110">
            {t(ui.quote, lang)}
          </Link>
        </div>
      </div>
    </section>
  );
}

// Design A: pages that replace the generic title band and layout.
const fullPages: Record<string, (lang: Locale) => React.ReactNode> = {
  "meeting-room-planner": (lang) => <ToolComingSoon lang={lang} slug="meeting-room-planner" />,
  "projector-calculator": (lang) => <ToolComingSoon lang={lang} slug="projector-calculator" />,
  solutions: (lang) => <SolutionsPage lang={lang} />,
  "solutions/proav": (lang) => <SolutionsPage lang={lang} />,
  "solutions/corporate": (lang) => <SolutionsPage lang={lang} />,
  about: (lang) => <AboutPage lang={lang} />,
  "solutions/sennheiser-hearing": (lang) => <SennheiserPage lang={lang} />,
  "solutions/proav/broadcast-video-production": (lang) => <SolutionDetailPage k="broadcast" lang={lang} />,
  "solutions/proav/professional-audio": (lang) => <SolutionDetailPage k="audio" lang={lang} />,
  "solutions/corporate/displays-led-projection": (lang) => <SolutionDetailPage k="display" lang={lang} />,
  "solutions/corporate/lighting": (lang) => <SolutionDetailPage k="lighting" lang={lang} />,
  "solutions/corporate/conference-rooms": (lang) => <SolutionDetailPage k="conference" lang={lang} />,
  partners: (lang) => <PartnersPage lang={lang} />,
  news: (lang) => <NewsPage lang={lang} />,
  contact: (lang) => <ContactPage lang={lang} />,
  "about/showroom": (lang) => <ShowroomPage lang={lang} />,
  projects: (lang) => (
    <section className={`${wrap} pt-16 md:pt-20`}>
      <Crumbs lang={lang} items={[{ label: { mn: "Төслүүд", en: "Projects" } }]} />
      <h1 className="text-[36px] font-semibold leading-[1.12] md:text-[47px]">{lang === "mn" ? "Онцлох төслүүд" : "Featured projects"}</h1>
      <p className="mt-4 max-w-[640px] text-lg text-[#b6c0cc]">
        {lang === "mn"
          ? "Телевиз, музей, шүүх, олон улсын байгууллагуудад зураг төслөөс хүлээлгэн өгөх хүртэл хэрэгжүүлсэн системүүд."
          : "Systems we have delivered for broadcasters, museums, courts and international organisations, from design to handover."}
      </p>
      <ProjectsA lang={lang} />
    </section>
  ),
  "led-calculator": (lang) => (
    <>
      <section className={`${wrap} pb-8 pt-16 md:pt-20`}>
        <Crumbs lang={lang} items={[{ label: { mn: "Төлөвлөх хэрэгсэл", en: "Planning tools" } }, { label: { mn: "LED тооцоолуур", en: "LED calculator" } }]} />
        <h1 className="text-[34px] font-semibold leading-[1.12] md:text-[44px]">{lang === "mn" ? "LED дэлгэцийн тооцоолуур" : "LED screen calculator"}</h1>
        <p className="mt-4 max-w-[680px] text-lg text-steel">
          {lang === "mn"
            ? "Хүссэн хэмжээгээ оруулахад кабинетын тоо, бодит хэмжээ, нягтрал, тохиромжтой үзэх зайг тооцоолно."
            : "Enter the size you want to see the cabinet count, actual size, resolution and comfortable viewing distance."}
        </p>
      </section>
      <section className={`${wrap} pb-4 pt-4`}>
        <LedCalculatorA lang={lang} />
      </section>
      <FormPanel
        lang={lang}
        title={{ mn: "Үнийн санал авах", en: "Request a quote" }}
        lead={{ mn: "Тооцоолсон хэмжээ, байршил, хэрэглээгээ бичээд илгээгээрэй.", en: "Send us the size, location and use of your screen." }}
      />
    </>
  ),
};

// Pages with their own content below the page title, keyed by path.
const extras: Record<string, (lang: Locale) => React.ReactNode> = {
  partners: (lang) => <PartnerBrands lang={lang} />,
  about: (lang) => <AboutProfile lang={lang} />,
  news: (lang) => <EventsList lang={lang} />,
  projects: (lang) => (
    <section className="container-site py-12">
      <ProjectsBrowser lang={lang} />
    </section>
  ),
  "led-calculator": (lang) => (
    <section className="container-site py-10 md:py-14">
      <LedCalculator lang={lang} />
    </section>
  ),
  studio: (lang) => (studioOpen ? <StageStudio lang={lang} /> : <StudioClosed lang={lang} />),
  "solutions/proav/professional-audio": (lang) => <LiveAudioSolution lang={lang} />,
  "solutions/corporate/conference-rooms": (lang) => <ConferenceRooms lang={lang} />,
  "solutions/sennheiser-hearing": (lang) => (
    <>
      <SennheiserShowcase lang={lang} />
      <SennheiserInfo lang={lang} />
    </>
  ),
  "solutions/corporate/displays-led-projection": (lang) => (
    <section className="container-site pt-12">
      <Link
        href={href(lang, ["led-calculator"])}
        className="group grid items-center gap-6 rounded-lg border border-line bg-surface p-6 hover:border-accent md:grid-cols-[minmax(0,1fr)_auto] md:p-8"
      >
        <span>
          <span className="block text-xl font-bold group-hover:text-accent">
            {lang === "mn" ? "LED дэлгэцээ өөрөө тооцоолоод үзээрэй" : "Work out your LED screen yourself"}
          </span>
          <span className="mt-1 block text-steel">
            {lang === "mn"
              ? "Хэмжээ, пикселийн алхмаа сонгоход кабинетын тоо, нягтрал, харах зай шууд гарна."
              : "Pick a size and pixel pitch to see cabinets, resolution and viewing distance."}
          </span>
        </span>
        <span className="rounded-md bg-brand px-5 py-3 text-center font-semibold text-white">
          {lang === "mn" ? "Тооцоолуур нээх" : "Open the calculator"}
        </span>
      </Link>
    </section>
  ),
};

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const moved = redirects[slug.join("/")];
  if (moved) return <Moved to={href(lang, moved)} lang={lang} />;
  const found = findByPath(slug);
  if (!found) notFound();
  const { node, parents, path } = found;
  if (solutionsComingSoon && path[0] === "solutions" && !stillOpen.has(path.join("/"))) {
    return <ComingSoon lang={lang} />;
  }
  // Design A pages that bring their whole layout.
  const full = fullPages[path.join("/")];
  if (full) return full(lang);
  const children = node.children ?? [];
  const isSolutionLeaf = path[0] === "solutions" && children.length === 0;
  const key = path.join("/");
  const extra = extras[key];
  const profileKey = solutionPages[key];
  const owner = node.contentOwner ?? (isSolutionLeaf && !extra && !profileKey ? solutionContent : undefined);
  const showForm = formPages.has(node.slug);

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-site py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-steel">
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <Link href={href(lang)} className="hover:text-ink">
                  {t(ui.home, lang)}
                </Link>
              </li>
              {parents.map((p, i) => (
                <li key={p.slug} className="before:mr-2 before:content-['/']">
                  <Link href={href(lang, path.slice(0, i + 1))} className="hover:text-ink">
                    {t(p.title, lang)}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-4 text-3xl md:text-4xl font-[620] measure">{t(node.title, lang)}</h1>
          {t(node.summary, lang) && <p className="mt-4 text-lg text-steel measure">{t(node.summary, lang)}</p>}
          {isStaging && owner && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-sm border border-line bg-paper px-3 py-1.5 text-sm text-steel">
              <span className="h-2 w-2 rounded-full bg-tally" aria-hidden="true" />
              {t(ui.pending, lang)}: {t(owner, lang)}
            </p>
          )}
        </div>
      </section>

      {profileKey && <SolutionProfile k={profileKey} lang={lang} />}

      {extra?.(lang)}

      {children.length > 0 && (
        <section className="container-site py-12">
          <ul className="divide-y divide-line border-y border-line">
            {children.map((c) => (
              <li key={c.slug}>
                <Link
                  href={href(lang, [...path, c.slug])}
                  className="group grid gap-2 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <span className="font-display text-xl font-semibold md:col-span-5 group-hover:text-tally">
                    {t(c.title, lang)}
                  </span>
                  <span className="text-steel md:col-span-6">{t(c.summary, lang)}</span>
                  <span className="hidden md:block md:col-span-1 text-right text-steel group-hover:text-tally" aria-hidden="true">
                    ›
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {ownCta.has(path.join("/")) ? null : showForm ? (
        <section className="container-site py-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
            <div className="rounded-md border border-line bg-surface p-6 md:p-10">
              <InquiryForm lang={lang} />
            </div>
            <ContactDetails lang={lang} />
          </div>
        </section>
      ) : (
        <section className="container-site py-12">
          <div className="flex flex-col gap-4 rounded-md bg-night px-6 py-8 text-white md:flex-row md:items-center md:justify-between md:px-10">
            <p className="font-display text-xl measure">
              {lang === "mn"
                ? "Танд тохирох системийг манай инженер сонгож өгнө."
                : "Our engineers will help you choose the right system."}
            </p>
            <Link href={href(lang, ["contact"])} className="shrink-0 rounded-sm bg-tally px-5 py-3 font-medium hover:bg-tally-dark">
              {t(ui.quote, lang)}
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
