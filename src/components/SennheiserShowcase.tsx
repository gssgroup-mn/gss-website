"use client";

import { useRef, useState } from "react";
import { sennheiserProducts as products, shopUrl } from "@/content/sennheiser";
import type { Locale } from "@/content/site";
import { basePath, t } from "@/lib/i18n";

// Product showcase in the style of a fashion lookbook: the chosen headphone floats in the
// centre, its neighbours wait blurred at the sides, and the model name sits large below.
// No autoplay: the visitor moves it with the names, the arrows, a swipe or the arrow keys.

const L = {
  label: { mn: "Sennheiser Hearing", en: "Sennheiser Hearing" },
  shop: { mn: "Shop now", en: "Shop now" },
  prev: { mn: "Өмнөх", en: "Previous" },
  next: { mn: "Дараах", en: "Next" },
  carousel: { mn: "Sennheiser чихэвчнүүд", en: "Sennheiser headphones" },
} as const;

/** -1, 0 or 1: where item i sits relative to the active one, wrapping around. */
function slot(i: number, active: number, n: number) {
  let d = (i - active + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

export default function SennheiserShowcase({ lang }: { lang: Locale }) {
  const [active, setActive] = useState(0);
  const n = products.length;
  const go = (i: number) => setActive(((i % n) + n) % n);
  const startX = useRef<number | null>(null);
  const p = products[active];

  return (
    <section
      className="sh-showcase relative overflow-hidden bg-white"
      aria-roledescription="carousel"
      aria-label={t(L.carousel, lang)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
    >
      <div className="container-site relative pb-14 pt-10 md:pb-20 md:pt-14">
        {/* Model list, top left (desktop) */}
        <div className="relative z-20 lg:absolute lg:left-8 lg:top-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">{t(L.label, lang)}</p>
          <ul className="mt-3 hidden lg:block">
            {products.map((x, i) => (
              <li key={x.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === active ? "true" : undefined}
                  className={`sh-name text-left text-xl uppercase leading-[1.25] ${i === active ? "is-active" : ""}`}
                >
                  {x.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Stage */}
        <div
          className="sh-stage relative mx-auto mt-6 lg:mt-0"
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
          }}
        >
          {products.map((x, i) => {
            const s = slot(i, active, n);
            return (
              <button
                key={x.id}
                type="button"
                tabIndex={s === 0 ? -1 : 0}
                aria-hidden={s === 0 ? true : undefined}
                aria-label={s === 0 ? undefined : x.name}
                onClick={() => s !== 0 && go(i)}
                className="sh-item"
                data-slot={s}
                style={{ "--slot": s } as React.CSSProperties}
              >
                <span className="sh-float">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${basePath}/products/${x.image}-800.webp`}
                    srcSet={`${basePath}/products/${x.image}-800.webp 800w, ${basePath}/products/${x.image}-1600.webp 1600w`}
                    sizes="(min-width: 1024px) 560px, 80vw"
                    alt={s === 0 ? x.name : ""}
                    draggable={false}
                    className="h-full w-full object-contain"
                  />
                </span>
              </button>
            );
          })}
          <span className="sh-shadow" aria-hidden="true" />
        </div>

        {/* Name, type and shop button */}
        <div className="relative z-20 mt-2 text-center">
          <h2 className="sh-title uppercase" aria-live="polite">
            {p.name}
          </h2>
          <p className="mt-2 text-sm text-steel">Sennheiser · {t(p.type, lang)}</p>
          <a
            href={shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-ink-2"
          >
            {t(L.shop, lang)} <span aria-hidden="true">↗</span>
          </a>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button type="button" onClick={() => go(active - 1)} aria-label={t(L.prev, lang)} className="sh-arrow">
              ←
            </button>
            <span className="min-w-16 text-sm tabular-nums text-steel">
              {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => go(active + 1)} aria-label={t(L.next, lang)} className="sh-arrow">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
