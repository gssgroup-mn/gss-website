"use client";

import { useEffect, useRef, useState } from "react";
import { sennheiserProducts as products, shopUrl } from "@/content/sennheiser";
import type { Locale } from "@/content/site";
import { basePath, t } from "@/lib/i18n";

// Product showcase in the style of a fashion lookbook, on the page's dark ground (photos cut out of their white backgrounds): the chosen headphone floats in the
// centre, its neighbours wait blurred at the sides, and the model name sits large below.
// It moves on by itself every 2 s and pauses while the mouse is over the product or focus is inside;
// no arrows or counter (by request); the names, a swipe or the arrow keys still move it.

const INTERVAL = 2000;

const L = {
  label: { mn: "Sennheiser Hearing", en: "Sennheiser Hearing" },
  shop: { mn: "Shop now", en: "Shop now" },
  carousel: { mn: "Sennheiser чихэвчнүүд", en: "Sennheiser headphones" },
} as const;

/** -1, 0 or 1: where item i sits relative to the active one, wrapping around. */
function slot(i: number, active: number, n: number) {
  let d = (i - active + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

// Names shown with only the first letter capitalised ("MOMENTUM" -> "Momentum");
// short model codes such as "HD" stay as they are.
const display = (name: string) =>
  name.replace(/\b([A-Z])([A-Z]{3,}\d*)\b/g, (_, a: string, b: string) => a + b.toLowerCase());

// First word in white, the rest in the accent blue ("Momentum" + " 5 Wireless").
function TwoTone({ name }: { name: string }) {
  const n = display(name);
  const i = n.indexOf(" ");
  if (i < 0) return <>{n}</>;
  return (
    <>
      {n.slice(0, i)}
      <span className="sh-rest">{n.slice(i)}</span>
    </>
  );
}

export default function SennheiserShowcase({ lang }: { lang: Locale }) {
  const [active, setActive] = useState(0);
  const n = products.length;
  const go = (i: number) => setActive(((i % n) + n) % n);
  const startX = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const p = products[active];

  useEffect(() => {
    if (hovered || n < 2) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => window.clearTimeout(id);
  }, [active, hovered, n]);

  return (
    <section
      className="sh-showcase relative overflow-hidden bg-[#07090d]"
      aria-roledescription="carousel"
      aria-label={t(L.carousel, lang)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
    >
      {/* Soft light behind the product, so dark headphones stand out on the dark page */}
      <div aria-hidden="true" className="sh-glow" />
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
                  className={`sh-name text-left text-xl leading-[1.25] ${i === active ? "is-active" : ""}`}
                >
                  <TwoTone name={x.name} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Stage */}
        <div
          className="sh-stage relative mx-auto mt-6 lg:mt-0"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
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
                    src={`${basePath}/products/${x.image}-cut-800.webp`}
                    srcSet={`${basePath}/products/${x.image}-cut-800.webp 800w, ${basePath}/products/${x.image}-cut-1600.webp 1600w`}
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
          <div aria-live={hovered ? "polite" : "off"}>
            <h2 key={p.id} className="sh-title sh-swap">
              <TwoTone name={p.name} />
            </h2>
            <p key={`${p.id}-type`} className="sh-swap mt-2 text-sm text-steel">
              Sennheiser · {t(p.type, lang)}
            </p>
          </div>
          <a
            href={shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="soft-btn mt-7 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold uppercase tracking-wider transition"
          >
            {t(L.shop, lang)} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
