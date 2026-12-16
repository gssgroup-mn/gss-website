import Link from "next/link";
import { contact } from "@/content/profile";
import type { Locale } from "@/content/site";
import { soonLabel, tools, toolsLabel } from "@/content/tools";
import { href, t } from "@/lib/i18n";
import { Crumbs, wrap } from "@/components/DesignA";
import ToolIcon from "@/components/ToolIcon";

// "Coming soon" for a planning tool that is not built yet: the broadcast test card, then a way on.
const BARS = [
  "#c0c0c0",
  "#c0c000",
  "#00c0c0",
  "#00c000",
  "#c000c0",
  "#c00000",
  "#0000c0",
];
const UNDER = [
  "#0000c0",
  "#111",
  "#c000c0",
  "#111",
  "#00c0c0",
  "#111",
  "#c0c0c0",
];

const L = {
  lead: {
    mn: "Энэ хэрэгслийг бид бэлтгэж байна. Тэр хүртэл манай инженерүүд таны танхимд тохирох шийдлийг үнэ төлбөргүй тооцоолж өгнө.",
    en: "We are building this tool. Until then, our engineers will work out the right setup for your room free of charge.",
  },
  live: { mn: "Бэлтгэл явагдаж байна", en: "In preparation" },
  now: { mn: "Одоо ашиглах боломжтой:", en: "Available now:" },
  quote: { mn: "Инженерээр тооцоолуулах", en: "Ask an engineer" },
  call: { mn: "Яаралтай бол залгаарай", en: "In a hurry? Call us" },
};

export default function ToolComingSoon({
  lang,
  slug,
}: {
  lang: Locale;
  slug: string;
}) {
  const tool = tools.find((x) => x.slug === slug)!;
  const ready = tools.filter((x) => x.ready);
  const phone = contact.phones[0];
  return (
    <section className="cs relative overflow-hidden">
      <div className="cs-glow" aria-hidden="true" />
      <div className={`${wrap} relative pb-24 pt-14 md:pt-16`}>
        <Crumbs
          lang={lang}
          items={[
            { label: toolsLabel, to: ["led-calculator"] },
            { label: tool.title },
          ]}
        />
        <div className="cs-card mt-6" aria-hidden="true">
          <div className="cs-bars">
            {BARS.map((c, i) => (
              <span
                key={c}
                style={{ background: c, animationDelay: `${i * 0.35}s` }}
              />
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
              {t(tool.title, lang)} · {t(L.live, lang)}
            </p>
            <h1 className="cs-title mt-4">{t(soonLabel, lang)}</h1>
            <p className="mt-6 max-w-xl text-lg text-[#c9d1da]">
              {t(tool.desc, lang)}
            </p>
            <p className="mt-3 max-w-xl text-steel">{t(L.lead, lang)}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur md:p-7">
            <p className="text-sm text-steel">{t(L.now, lang)}</p>
            {ready.map((x) => (
              <Link
                key={x.slug}
                href={href(lang, [x.slug])}
                className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-[#0c1016] px-5 py-4 font-semibold transition-colors hover:border-accent/60"
              >
                <ToolIcon icon={x.icon} className="h-6 w-6 shrink-0" />
                <span className="flex-1">{t(x.title, lang)}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
            <Link
              href={href(lang, ["contact"])}
              className="solid-btn mt-3 flex items-center justify-between px-5 py-4"
            >
              {t(L.quote, lang)} <span aria-hidden="true">→</span>
            </Link>
            <p className="mt-5 text-sm text-steel">
              {t(L.call, lang)}:{" "}
              <a
                href={`tel:${phone.tel}`}
                className="font-semibold text-ink hover:underline"
              >
                {phone.text}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
