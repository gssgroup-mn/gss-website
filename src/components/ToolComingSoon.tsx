import Link from "next/link";
import type { Locale } from "@/content/site";
import { soonLabel, tools, toolsLabel } from "@/content/tools";
import { href, t } from "@/lib/i18n";
import { Crumbs, wrap } from "@/components/DesignA";
import RoomBlueprint from "@/components/RoomBlueprint";
import ProjectorBlueprint from "@/components/ProjectorBlueprint";

// "Coming soon" for a planning tool that is not built yet, drawn as an engineering blueprint:
// a grid background and an animated line drawing of what the tool will plan.
const L = {
  lead: {
    "meeting-room-planner": {
      mn: "танхимынхаа хэмжээ, суудлын тоог оруулаад тохирох дэлгэц, дуу, камерын байрлалыг харах хэрэгслийг бид нэвтрүүлж байна.",
      en: "enter your room size and seating to see where the displays, audio and cameras should go. We are introducing it soon.",
    },
    "projector-calculator": {
      mn: "дэлгэцийн хэмжээ, проекторын зай, линз, гэрэлтүүлгийг тооцоолох хэрэгслийг бид нэвтрүүлж байна.",
      en: "work out screen size, throw distance, lens and brightness. We are introducing it soon.",
    },
  } as Record<string, { mn: string; en: string }>,
  quote: { mn: "Инженерээр тооцоолуулах", en: "Ask an engineer" },
};

export default function ToolComingSoon({ lang, slug }: { lang: Locale; slug: string }) {
  const tool = tools.find((x) => x.slug === slug)!;
  const led = tools.find((x) => x.ready)!;
  const lead = L.lead[slug];
  return (
    <section className="bp relative overflow-hidden">
      <div className={`${wrap} relative grid items-center gap-12 pb-24 pt-14 md:pt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]`}>
        <div>
          <Crumbs lang={lang} items={[{ label: toolsLabel, to: ["led-calculator"] }, { label: tool.title }]} />
          <h1 className="font-display text-[56px] font-semibold leading-[1.02] md:text-[84px]">
            {lang === "mn" ? (
              <>
                Тун
                <br />
                <span className="text-accent">удахгүй</span>
              </>
            ) : (
              <>
                Coming
                <br />
                <span className="text-accent">soon</span>
              </>
            )}
          </h1>
          <span className="sr-only">{t(soonLabel, lang)}</span>
          <p className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-[#a9c3da]">
            <b className="font-semibold text-white">{t(tool.title, lang)}</b> — {lead ? t(lead, lang) : t(tool.desc, lang)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href(lang, ["contact"])} className="soft-btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold">
              {t(L.quote, lang)} <span aria-hidden="true">→</span>
            </Link>
            <Link href={href(lang, [led.slug])} className="soft-btn inline-flex items-center rounded-full px-6 py-3.5 text-[15px] font-semibold">
              {t(led.title, lang)}
            </Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[680px]">{slug === "projector-calculator" ? <ProjectorBlueprint lang={lang} /> : <RoomBlueprint lang={lang} />}</div>
      </div>
    </section>
  );
}
