"use client";

import { Reveal, RevealGroup, RevealItem } from "@/components/MotionPrimitives";

import { useState } from "react";
import type { Locale } from "@/content/site";
import { basePath, t } from "@/lib/i18n";
import { categoryLabel, projectImage, projectYears, projects, type SolutionKey } from "@/content/profile";

// Design A projects list: category and year filters (years from 2015, when GSS was founded).
// The first match is shown as the large featured card. No project counts are shown (by request).
const CATS: (SolutionKey | "all")[] = ["all", "broadcast", "audio", "display", "lighting", "conference"];
const YEARS = Array.from({ length: 2026 - 2015 + 1 }, (_, i) => 2026 - i);

export default function ProjectsA({ lang }: { lang: Locale }) {
  const [cat, setCat] = useState<SolutionKey | "all">("all");
  const [year, setYear] = useState<number | "all">("all");
  const list = [...projects]
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.id - a.id)
    .filter((p) => (cat === "all" || p.category === cat) && (year === "all" || (p.year !== undefined && p.year <= year && year <= (p.until ?? p.year))));
  const [first, ...rest] = list;
  const label = (c: SolutionKey | "all") => (c === "all" ? (lang === "mn" ? "Бүгд" : "All") : t(categoryLabel[c], lang));
  const who = (p: (typeof projects)[number]) => p.customer?.[lang] ?? p.name[lang];

  return (
    <>
      <div className="mt-9 flex flex-wrap items-center gap-2.5">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === cat}
            onClick={() => setCat(c)}
            className={`rounded-full border px-[18px] py-2 text-[15px] font-medium transition-colors ${c === cat ? "border-white bg-white text-[#07090d]" : "border-white/20 text-ink hover:border-white/60"}`}
          >
            {label(c)}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm text-steel">
          {lang === "mn" ? "Он" : "Year"}
          <select
            value={year}
            onChange={(e) => setYear(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="rounded-lg border border-white/20 bg-surface px-3 py-2 text-ink"
          >
            <option value="all">{lang === "mn" ? "Бүх он" : "All years"}</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="pb-8 pt-10">
        {!first && (
          <div className="py-16 text-center text-steel">
            <p className="mb-4 text-lg">{lang === "mn" ? "Энэ шүүлтүүрт тохирох төсөл олдсонгүй." : "No projects match this filter."}</p>
            <button type="button" onClick={() => (setCat("all"), setYear("all"))} className="rounded-full border border-white/20 px-[18px] py-2 text-ink hover:border-white/60">
              {lang === "mn" ? "Шүүлтүүрийг арилгах" : "Clear filters"}
            </button>
          </div>
        )}
        {first && (
          <Reveal key={`top-${cat}-${year}`} className="mb-7 flex flex-wrap items-center gap-10 overflow-hidden rounded-[18px] border border-line bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={basePath + projectImage(first.id)} alt="" className="aspect-video w-full min-w-0 flex-[1_1_560px] object-cover" />
            <div className="min-w-0 flex-[1_1_380px] px-8 pb-8 md:py-8 md:pl-2">
              <p className="mb-2.5 text-[13px] font-semibold text-accent">
                {first.year ? `${projectYears(first)} · ` : ""}{t(categoryLabel[first.category], lang)}
              </p>
              <h2 className="mb-2.5 text-[27px] font-semibold leading-tight">{who(first)}</h2>
              {first.customer && <p className="mb-4 text-[#b6c0cc]">{first.name[lang]}</p>}
              <p className="text-[13px] text-steel">{first.brands.join(" · ")}</p>
            </div>
          </Reveal>
        )}
        {/* Keyed on the filter so the cards come in again after it changes */}
        <RevealGroup key={`${cat}-${year}`} className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <RevealItem key={p.id} stretch={false}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={basePath + projectImage(p.id)} alt="" loading="lazy" className="block aspect-[16/10] w-full rounded-xl object-cover" />
              <p className="mb-1 mt-4 text-[13px] font-semibold text-accent">
                {p.year ? `${projectYears(p)} · ` : ""}{t(categoryLabel[p.category], lang)}
              </p>
              <h3 className="text-[19px] font-semibold">{who(p)}</h3>
              {p.customer && <p className="mt-1 text-[15px] text-steel">{p.name[lang]}</p>}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </>
  );
}
