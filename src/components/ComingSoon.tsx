import Link from "next/link";
import { contact } from "@/content/profile";
import { pages, ui, type Locale } from "@/content/site";
import { href, t } from "@/lib/i18n";

// Shown on the Solutions pages while their content is being prepared (site.ts: solutionsComingSoon).
// The look is a broadcast test card: the brand's SMPTE colour bars, lit one after another.

const BARS = ["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0"];
const UNDER = ["#0000c0", "#111", "#c000c0", "#111", "#00c0c0", "#111", "#c0c0c0"];

const L = {
  eyebrow: { mn: "Шийдлүүд", en: "Solutions" },
  title: { mn: "Тун удахгүй", en: "Coming soon" },
  lead: {
    mn: "Бид шийдлүүдийн хуудсыг шинэчилж байна. Удахгүй энд өргөн нэвтрүүлэг, мэргэжлийн аудио, дэлгэц, гэрэлтүүлэг, хурлын танхимын шийдлүүдээ дэлгэрэнгүй танилцуулна.",
    en: "We are rebuilding our solutions pages. Broadcast, professional audio, displays, lighting and meeting-room solutions will be here shortly.",
  },
  live: { mn: "Бэлтгэл явагдаж байна", en: "In preparation" },
  now: { mn: "Одоо үзэх боломжтой:", en: "Available now:" },
  sennheiser: { mn: "Sennheiser Hearing", en: "Sennheiser Hearing" },
  call: { mn: "Яаралтай бол залгаарай", en: "In a hurry? Call us" },
} as const;

export default function ComingSoon({ lang }: { lang: Locale }) {
  const areas = (pages.find((p) => p.slug === "solutions")?.children ?? [])
    .flatMap((g) => g.children ?? [])
    .map((c) => t(c.title, lang));
  const phone = contact.phones[0];

  return (
    <section className="cs relative overflow-hidden bg-night text-white">
      <div className="cs-glow" aria-hidden="true" />

      <div className="container-site relative py-14 md:py-20">
        {/* Test card */}
        <div className="cs-card" aria-hidden="true">
          <div className="cs-bars">
            {BARS.map((c, i) => (
              <span key={c} style={{ background: c, animationDelay: `${i * 0.35}s` }} />
            ))}
          </div>
          <div className="cs-under">
            {UNDER.map((c, i) => (
              <span key={i} style={{ background: c }} />
            ))}
          </div>
        </div>

        <div className="relative mt-10 grid gap-10 md:mt-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              <span className="cs-tally" aria-hidden="true" />
              {t(L.eyebrow, lang)} · {t(L.live, lang)}
            </p>
            <h1 className="cs-title mt-4">{t(L.title, lang)}</h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">{t(L.lead, lang)}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-white/80">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/15 bg-surface/5 p-6 backdrop-blur md:p-7">
            <p className="text-sm text-white/60">{t(L.now, lang)}</p>
            <Link
              href={href(lang, ["solutions", "sennheiser-hearing"])}
              className="mt-3 flex items-center justify-between rounded-lg bg-surface px-5 py-4 font-semibold text-ink transition hover:bg-surface/90"
            >
              {t(L.sennheiser, lang)} <span aria-hidden="true">→</span>
            </Link>
            <Link
              href={href(lang, ["contact"])}
              className="mt-3 flex items-center justify-between rounded-lg bg-tally px-5 py-4 font-semibold text-white transition hover:bg-tally-dark"
            >
              {t(ui.quote, lang)} <span aria-hidden="true">→</span>
            </Link>
            <p className="mt-5 text-sm text-white/60">
              {t(L.call, lang)}:{" "}
              <a href={`tel:${phone.tel}`} className="font-semibold text-white hover:underline">
                {phone.text}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
