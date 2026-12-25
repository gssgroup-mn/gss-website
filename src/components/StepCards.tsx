"use client";

import { useEffect, useRef, useState } from "react";
import StepArt from "@/components/StepArt";
import type { Locale, Text } from "@/content/site";
import { basePath, t } from "@/lib/i18n";

// "Four steps from idea to operation" as a quadrant infographic: on large screens four cards in a 2×2 grid
// (01 top-left, 02 top-right, 03 bottom-right, 04 bottom-left, clockwise) around a round title with a
// four-colour ring; each card's inner corner curves around that circle (.quad mask in globals.css).
// At rest a card shows only its number, icon and title. On hover (tap on touch screens) a photo fades in
// and zooms slightly under a dark glass layer and the description fades in. Phones get a plain stack.
const COLORS: [string, string][] = [
  ["#3aa8ff", "#0077b6"],
  ["#2fd3c4", "#0a8f86"],
  ["#9b7bff", "#5b3fd1"],
  ["#ffb04a", "#d9771b"],
];
const PHOTOS = ["project-04", "project-09", "project-21", "project-17"];
// At rest: white cards washed with a pale tint of the step colour.
// On hover/tap they turn dark: photo, dark glass, white text.
// The tint is strongest in the corner with the icon (top-left for the top row, bottom-left for the
// bottom row) and fades to white across the card.
const TINTS = [
  "bg-linear-to-br from-sky-300 via-sky-100 via-45% to-white",
  "bg-linear-to-br from-emerald-300 via-emerald-100 via-45% to-white",
  "bg-linear-to-tr from-purple-300 via-purple-100 via-45% to-white",
  "bg-linear-to-tr from-amber-300 via-amber-100 via-45% to-white",
];
// Corner of each card that faces the centre, grid position, and where its content sits (away from that corner).
const QUAD = [
  { cls: "quad-tl", order: "lg:order-1", content: "lg:justify-start", glow: "0% 0%", art: "lg:right-auto lg:left-9 lg:bottom-7" },
  { cls: "quad-tr", order: "lg:order-2", content: "lg:justify-start lg:pl-[160px]", glow: "100% 0%", art: "lg:right-9 lg:bottom-7" },
  { cls: "quad-br", order: "lg:order-4", content: "lg:justify-end lg:pl-[160px]", glow: "100% 100%", art: "lg:bottom-auto lg:right-9 lg:top-7" },
  { cls: "quad-bl", order: "lg:order-3", content: "lg:justify-end", glow: "0% 100%", art: "lg:bottom-auto lg:right-auto lg:left-9 lg:top-7" },
];
const ICONS = [
  <g key="1">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </g>,
  <g key="2">
    <path d="M3 21l3-1 12-12-2-2L4 18z" />
    <path d="M14 6l2 2" />
    <path d="M3 3h7M3 3v7" />
  </g>,
  <path key="3" d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />,
  <g key="4">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="14" width="4" height="6" rx="1.5" />
    <rect x="17" y="14" width="4" height="6" rx="1.5" />
  </g>,
];

const EASE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function StepCards({ steps, lang, title }: { steps: { title: Text; body: Text }[]; lang: Locale; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  // Pause the line-art animations while the section is off screen.
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const toggle = (i: number) => {
    // Only touch screens toggle on tap; with a mouse the card follows the pointer.
    if (window.matchMedia("(hover: none)").matches) setOpen((o) => (o === i ? null : i));
  };

  return (
    <div ref={ref} className={`relative ${visible ? "" : "sa-paused"}`}>
      <ol className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        {steps.map((s, i) => {
          const [c1, c2] = COLORS[i];
          const q = QUAD[i];
          return (
            <li key={i} className={q.order}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={open === i}
                data-open={open === i}
                style={{ "--c1": c1, "--glow": `${c1}88` } as React.CSSProperties}
                className={`quad ${q.cls} group relative flex min-h-[270px] w-full flex-col overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--c1)_35%,transparent)] ${TINTS[i]} p-7 text-left outline-none transition-[border-color,box-shadow] lg:min-h-[300px] lg:p-9 ${q.content} ${EASE} hover:border-[var(--c1)] hover:shadow-[0_0_30px_var(--glow)] shadow-[0_14px_40px_-12px_var(--glow)] focus-visible:border-[var(--c1)] data-[open=true]:border-[var(--c1)] data-[open=true]:shadow-[0_0_30px_var(--glow)]`}
              >
                {/* Photo + dark glass: hidden at rest */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${basePath}/profile/${PHOTOS[i]}.jpg`}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full scale-100 object-cover opacity-0 transition-[opacity,transform] ${EASE} group-hover:scale-105 group-hover:opacity-100 group-focus-visible:scale-105 group-focus-visible:opacity-100 group-data-[open=true]:scale-105 group-data-[open=true]:opacity-100`}
                />
                <div
                  className={`absolute inset-0 bg-[rgb(7_9_13_/_0.72)] opacity-0 backdrop-blur-[6px] transition-opacity ${EASE} group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[open=true]:opacity-100`}
                  aria-hidden="true"
                />
                {/* Animated line art in the empty corner; fades out when the photo and text come in */}
                <div
                  className={`pointer-events-none absolute bottom-4 right-4 h-[120px] w-[150px] opacity-90 transition-opacity lg:h-[124px] lg:w-[155px] ${q.art} ${EASE} group-hover:opacity-0 group-focus-visible:opacity-0 group-data-[open=true]:opacity-0`}
                  aria-hidden="true"
                >
                  {/* Soft colour glow behind the art */}
                  <div className="absolute -inset-6 rounded-full blur-2xl" style={{ background: `radial-gradient(closest-side, ${c1}aa, ${c1}33 60%, transparent)` }} />
                  <div className="relative h-full w-full">
                    <StepArt i={i} color={c2} />
                  </div>
                </div>
                {/* Thin coloured edge along the curved inner corner (large screens) */}
                <span className="quad-arc" aria-hidden="true" />

                <div className="relative max-w-[420px]">
                  <div className="mb-4 flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px]" style={{ background: `${c1}1f`, border: `1px solid ${c1}55` }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c1} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {ICONS[i]}
                      </svg>
                    </span>
                    <span className="bg-clip-text font-display text-[34px] font-semibold leading-none text-transparent" style={{ backgroundImage: `linear-gradient(180deg,${c1},${c2})` }}>
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className={`text-[21px] font-semibold leading-snug text-slate-900 transition-colors ${EASE} group-hover:text-white group-focus-visible:text-white group-data-[open=true]:text-white`}>{t(s.title, lang)}</h3>
                  {/* Description: opens from 0 height and fades in */}
                  <div className={`grid grid-rows-[0fr] transition-[grid-template-rows] ${EASE} group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] group-data-[open=true]:grid-rows-[1fr]`}>
                    <div className="overflow-hidden">
                      <p
                        className={`translate-y-2 pt-3 text-[15px] leading-[1.65] text-[#d5dce4] opacity-0 transition-[opacity,transform] delay-100 ${EASE} group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100`}
                      >
                        {t(s.body, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Round title in the middle, ringed by the four step colours (large screens) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[272px] w-[272px] -translate-x-1/2 -translate-y-1/2 lg:block" aria-hidden="true">
        <div className="quad-ring absolute inset-0 rounded-full" />
        <div className="absolute inset-[14px] flex items-center justify-center rounded-full border border-line bg-[#0b0f15] px-8 text-center shadow-[0_0_60px_rgb(0_0_0_/_0.6)]">
          <span className="text-[21px] font-semibold leading-snug text-white">{title}</span>
        </div>
      </div>
    </div>
  );
}
