"use client";

import { useState } from "react";
import type { Locale, Text } from "@/content/site";
import { basePath, t } from "@/lib/i18n";

// "Four steps from idea to operation": photo cards. At rest only the number and title show over the photo.
// On hover (or tap on touch screens, where hover doesn't exist) the photo zooms, blurs and darkens, a dark
// glass layer slides up, the title rises and the description fades in, and the card's colour border glows.
const COLORS: [string, string][] = [
  ["#3aa8ff", "#0077b6"],
  ["#2fd3c4", "#0a8f86"],
  ["#9b7bff", "#5b3fd1"],
  ["#ffb04a", "#d9771b"],
];
const PHOTOS = ["project-04", "project-09", "project-21", "project-17"];

// Each effect is written three times: group-hover (mouse), group-focus-visible (keyboard) and
// group-data-[open=true] (tapped open on a touch screen). Tailwind needs the class names spelled out.
const EASE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function StepCards({ steps, lang }: { steps: { title: Text; body: Text }[]; lang: Locale }) {
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (i: number) => {
    // Only touch screens toggle on tap; with a mouse the card follows the pointer.
    if (window.matchMedia("(hover: none)").matches) setOpen((o) => (o === i ? null : i));
  };

  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => {
        const [c1, c2] = COLORS[i];
        return (
          <li key={i}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={open === i}
              data-open={open === i}
              style={{ "--c1": c1, "--glow": `${c1}66` } as React.CSSProperties}
              className={`group relative block h-[420px] w-full overflow-hidden rounded-[18px] border border-[color-mix(in_srgb,var(--c1)_35%,transparent)] bg-surface text-left outline-none transition-[border-color,box-shadow] ${EASE} group-hover:border-[var(--c1)] group-focus-visible:border-[var(--c1)] group-data-[open=true]:border-[var(--c1)] group-hover:shadow-[0_0_0_1px_var(--c1),0_0_32px_var(--glow)] group-focus-visible:shadow-[0_0_0_1px_var(--c1),0_0_32px_var(--glow)] group-data-[open=true]:shadow-[0_0_0_1px_var(--c1),0_0_32px_var(--glow)]`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${basePath}/profile/${PHOTOS[i]}.jpg`}
                alt=""
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-[transform,filter] ${EASE} group-hover:scale-110 group-focus-visible:scale-110 group-data-[open=true]:scale-110 group-hover:blur-sm group-focus-visible:blur-sm group-data-[open=true]:blur-sm group-hover:brightness-50 group-focus-visible:brightness-50 group-data-[open=true]:brightness-50`}
              />
              {/* Shade under the title so it reads on any photo */}
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(180deg,transparent,rgb(7_9_13_/_0.88))]" aria-hidden="true" />
              {/* Dark glass that slides up on hover */}
              <div
                className={`absolute inset-0 translate-y-full bg-[rgb(7_9_13_/_0.45)] backdrop-blur-md transition-transform ${EASE} group-hover:translate-y-0 group-focus-visible:translate-y-0 group-data-[open=true]:translate-y-0`}
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg,${c1},${c2})` }} aria-hidden="true" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span
                  className="bg-clip-text font-display text-[34px] font-semibold leading-none text-transparent"
                  style={{ backgroundImage: `linear-gradient(180deg,${c1},${c2})` }}
                >
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-[20px] font-semibold leading-snug text-white">{t(s.title, lang)}</h3>
                {/* Description: height opens from 0, text fades in and slides up */}
                <div className={`grid grid-rows-[0fr] transition-[grid-template-rows] ${EASE} group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] group-data-[open=true]:grid-rows-[1fr]`}>
                  <div className="overflow-hidden">
                    <p
                      className={`translate-y-3 pt-3 text-[14.5px] leading-[1.6] text-[#d5dce4] opacity-0 transition-[opacity,transform] delay-100 ${EASE} group-hover:translate-y-0 group-focus-visible:translate-y-0 group-data-[open=true]:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[open=true]:opacity-100`}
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
  );
}
