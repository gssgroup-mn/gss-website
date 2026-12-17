import Link from "next/link";
import type { Locale } from "@/content/site";
import { soonLabel, tools, toolsLabel } from "@/content/tools";
import { href, t } from "@/lib/i18n";
import { Crumbs, wrap } from "@/components/DesignA";

// "Coming soon" for a planning tool that is not built yet, drawn as an engineering blueprint:
// a grid background and a line drawing of what the tool will plan.
const L = {
  lead: {
    "meeting-room-planner": {
      mn: "танхимынхаа хэмжээ, суудлын тоог оруулаад тохирох дэлгэц, дуу, камерын байрлалыг харах хэрэгслийг бид зурж байна.",
      en: "enter your room size and seating to see where the displays, audio and cameras should go. We are drawing it now.",
    },
    "projector-calculator": {
      mn: "дэлгэцийн хэмжээ, проекторын зай, линз, гэрэлтэлтийг хэдхэн секундэд тооцоолох хэрэгслийг бид зурж байна.",
      en: "work out screen size, throw distance, lens and brightness in seconds. We are drawing it now.",
    },
  } as Record<string, { mn: string; en: string }>,
  quote: { mn: "Инженерээр тооцоолуулах", en: "Ask an engineer" },
};

const C = "#7cc6ff";
const label = { fill: C, stroke: "none", fontSize: 13, fontFamily: "var(--font-sans)" } as const;

function RoomDrawing({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  return (
    <svg viewBox="40 20 680 590" fill="none" stroke={C} strokeWidth="1.6" className="h-auto w-full" aria-hidden="true">
      <rect x="80" y="90" width="540" height="420" strokeWidth="2.4" />
      <rect x="230" y="60" width="240" height="14" fill="rgb(124 198 255 / .25)" />
      <text x="350" y="50" textAnchor="middle" {...label}>{mn ? "LED / ДЭЛГЭЦ 4.0 м" : "LED / DISPLAY 4.0 m"}</text>
      <rect x="210" y="230" width="280" height="130" rx="65" />
      <g fill="rgb(124 198 255 / .15)">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <circle cx={240 + i * 55} cy="205" r="14" />
            <circle cx={240 + i * 55} cy="385" r="14" />
          </g>
        ))}
        <circle cx="185" cy="295" r="14" />
        <circle cx="515" cy="295" r="14" />
      </g>
      <path d="M350 76 L250 220 M350 76 L450 220" strokeDasharray="5 6" opacity=".7" />
      <circle cx="350" cy="295" r="10" />
      <circle cx="350" cy="295" r="30" strokeDasharray="3 5" />
      <circle cx="350" cy="295" r="55" strokeDasharray="3 7" opacity=".6" />
      <path d="M600 110l-30 22" />
      <circle cx="604" cy="106" r="8" />
      <text x="548" y="152" {...label} fontSize={12}>{mn ? "PTZ камер" : "PTZ camera"}</text>
      <path d="M80 560H620M80 552v16M620 552v16" />
      <text x="350" y="585" textAnchor="middle" {...label} fontSize={14}>8.4 {mn ? "м" : "m"}</text>
      <path d="M650 90V510M642 90h16M642 510h16" />
      <text x="672" y="300" {...label} fontSize={14} transform="rotate(90 672 300)">6.2 {mn ? "м" : "m"}</text>
    </svg>
  );
}

function ProjectorDrawing({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  const m = mn ? "м" : "m";
  return (
    <svg viewBox="20 40 700 560" fill="none" stroke={C} strokeWidth="1.6" className="h-auto w-full" aria-hidden="true">
      {/* Side view: ceiling, projector, beam, screen, floor */}
      <path d="M40 90H700" strokeWidth="2.4" />
      <path d="M40 520H700" strokeWidth="2.4" />
      <g opacity=".35">
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${50 + i * 30} 90l-14-14`} />
        ))}
      </g>
      <path d="M170 90V128M150 90V128" />
      <rect x="120" y="128" width="96" height="44" rx="8" fill="rgb(124 198 255 / .12)" />
      <circle cx="216" cy="150" r="11" fill="rgb(124 198 255 / .25)" />
      <path d="M227 150L620 130M227 150L620 400" />
      <path d="M227 150L620 130L620 400Z" fill="rgb(124 198 255 / .06)" stroke="none" />
      <path d="M227 150L620 265" strokeDasharray="5 6" opacity=".7" />
      <rect x="620" y="122" width="10" height="286" fill="rgb(124 198 255 / .25)" />
      <text x="600" y="112" textAnchor="end" {...label}>{mn ? "ДЭЛГЭЦ 3.0 м · 16:9" : "SCREEN 3.0 m · 16:9"}</text>
      <path d="M660 130V400M652 130h16M652 400h16" />
      <text x="684" y="265" {...label} fontSize={14} transform="rotate(90 684 265)">1.69 {m}</text>
      <path d="M216 470H620M216 462v16M620 462v16" />
      <text x="330" y="455" textAnchor="middle" {...label} fontSize={14}>{mn ? `Проекцын зай 4.2 ${m}` : `Throw distance 4.2 ${m}`}</text>
      <text x="300" y="132" {...label} fontSize={12}>Throw 1.4 : 1</text>
      <text x="120" y="200" {...label} fontSize={12}>5000 lm</text>
      <g fill="rgb(124 198 255 / .15)">
        <circle cx="500" cy="488" r="9" />
        <path d="M490 520V506a10 10 0 0 1 20 0V520" />
        <circle cx="550" cy="488" r="9" />
        <path d="M540 520V506a10 10 0 0 1 20 0V520" />
      </g>
    </svg>
  );
}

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
        <div className="mx-auto w-full max-w-[680px]">{slug === "projector-calculator" ? <ProjectorDrawing lang={lang} /> : <RoomDrawing lang={lang} />}</div>
      </div>
    </section>
  );
}
