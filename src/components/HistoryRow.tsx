"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/content/site";
import { basePath, t } from "@/lib/i18n";
import { history } from "@/content/profile";

const COLORS = ["#3aa8ff", "#2fc4d3", "#2fd3a0", "#9b7bff", "#c77bff", "#ffb04a"];
const N = history.length;
const colorAt = (i: number) => COLORS[Math.min(COLORS.length - 1, Math.floor((i * COLORS.length) / N))];

const L = {
  era: { group: { mn: "Группийн түүх", en: "The group" }, gss: { mn: "GSS, 2015 оноос", en: "GSS, since 2015" } },
  prev: { mn: "Өмнөх", en: "Previous" },
  next: { mn: "Дараах", en: "Next" },
  hint: { mn: "Хажуу тийш гүйлгэж үзнэ үү", en: "Scroll sideways to see more" },
};

/**
 * About page history, 1991 onwards, as one horizontal row: a line with a dot per year,
 * a card under each dot. Swipe, scroll sideways or use the arrows; the page itself does
 * not get longer.
 */
export default function HistoryRow({ lang, heading }: { lang: Locale; heading: ReactNode }) {
  const box = useRef<HTMLOListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = box.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = box.current;
    if (!el) return;
    const card = el.querySelector("li")?.getBoundingClientRect().width ?? 300;
    const step = Math.max(card, Math.floor(el.clientWidth / card) * card - card);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn =
    "grid h-11 w-11 place-items-center rounded-full border border-line text-white transition hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          {heading}
          <p className="mt-2 text-sm text-steel md:hidden">{t(L.hint, lang)} →</p>
        </div>
        <div className="hidden shrink-0 gap-2 md:flex">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label={t(L.prev, lang)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label={t(L.next, lang)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>

      <div className="relative">
        <ol
          ref={box}
          onScroll={update}
          className="hr-row flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-2"
          tabIndex={0}
          aria-label={lang === "mn" ? "Бидний түүх, 1991 оноос" : "Our history since 1991"}
        >
          {history.map((h, i) => {
            const c = colorAt(i);
            const firstOfEra = history.findIndex((x) => x.era === h.era) === i;
            return (
              <li key={`${h.year}-${h.title.en}`} className="flex w-[78vw] shrink-0 snap-start flex-col pr-5 sm:w-[300px]">
                <div className="mb-2 flex h-5 items-center">
                  {firstOfEra && (
                    <span className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: c, borderColor: `${c}66` }}>
                      {t(L.era[h.era], lang)}
                    </span>
                  )}
                </div>
                <div className="font-display text-[28px] font-semibold leading-tight" style={{ color: c }}>
                  {h.year.replace(", ", "–")}
                </div>
                {/* the line runs through every item's dot, padding included, so it reads as one line */}
                <div className="relative my-4 h-[18px]" aria-hidden="true">
                  <div className="absolute left-0 right-[-20px] top-1/2 h-0.5 -translate-y-1/2" style={{ background: `linear-gradient(90deg, ${c}, ${colorAt(i + 1)})`, opacity: i === N - 1 ? 0 : 0.55 }} />
                  <div className="relative h-[18px] w-[18px] rounded-full border-[3px] bg-[#07090d]" style={{ borderColor: c, boxShadow: `0 0 0 6px ${c}22, 0 0 18px ${c}88` }} />
                </div>
                <div className="relative min-h-[150px] flex-1 overflow-hidden rounded-2xl border border-line bg-surface px-5 py-5">
                  <div className="absolute left-0 right-0 top-0 z-10 h-[3px]" style={{ background: c }} aria-hidden="true" />
                  {h.img && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={basePath + h.img} alt={t(h.title, lang)} loading="lazy" className="-mx-5 -mt-5 mb-4 aspect-[2/1] w-[calc(100%+2.5rem)] max-w-none object-cover" />
                  )}
                  <div className="mb-1.5 font-display text-[15px] font-semibold tracking-[0.04em]">{t(h.title, lang)}</div>
                  <div className="text-sm leading-relaxed text-steel">{h.items.map((x) => t(x, lang)).join(" ")}</div>
                </div>
              </li>
            );
          })}
        </ol>
        <div className={`pointer-events-none absolute bottom-0 right-0 top-0 w-16 bg-linear-to-l from-[#07090d] transition-opacity ${edge.end ? "opacity-0" : "opacity-100"}`} aria-hidden="true" />
      </div>

      <div className="mt-6 h-0.5 overflow-hidden rounded bg-line" aria-hidden="true">
        <div className="h-full rounded bg-[linear-gradient(90deg,#3aa8ff,#2fd3a0,#9b7bff,#ffb04a)]" style={{ width: `${Math.max(8, progress * 100)}%` }} />
      </div>
    </div>
  );
}
