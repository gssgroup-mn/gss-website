"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/content/hero";
import type { Locale } from "@/content/site";
import { basePath, href, t } from "@/lib/i18n";

// Design A hero: three stacked slides that cross-fade every 4.5 s and pause on hover or focus.
// 1) company — studio photo under an LED-pixel grid, a recorder read-out and a moving level meter
// 2) MOMENTUM 5 — the finished banner, edge to edge, with the shop button under its lettering
// 3) Blackmagic Ethernet Switch 820 — text with the rack unit on a light panel
const INTERVAL = 4500;
const BARS = Array.from({ length: 64 }, (_, k) => ({
  delay: `-${((k * 37) % 23) / 10}s`,
  duration: `${0.8 + ((k * 13) % 9) / 10}s`,
}));

export default function HeroSlider({ lang }: { lang: Locale }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;
  const startX = useRef<number | null>(null);
  const [company, m5, bmd] = heroSlides;

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => window.clearTimeout(id);
  }, [i, paused, n]);

  const go = (k: number) => setI(((k % n) + n) % n);
  const cls = (k: number) => `ah-slide ${k === i ? "is-on" : ""}`;
  const external = (h: string | string[]) => typeof h === "string";

  return (
    <section
      className="ah-hero"
      aria-roledescription="carousel"
      aria-label={lang === "mn" ? "Онцлох мэдээлэл" : "Highlights"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(i - 1);
        if (e.key === "ArrowRight") go(i + 1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      }}
    >
      {/* 1. Company */}
      <div className={cls(0)} aria-hidden={i !== 0}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${basePath}/profile/project-06.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="ah-ledgrid absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,11,.96)_0%,rgba(5,7,11,.82)_45%,rgba(5,7,11,.2)_100%)]" />
        <div className="ah-hud absolute right-5 top-[104px] hidden gap-4 sm:flex md:right-8" aria-hidden="true">
          <span>
            <span className="ah-rec text-[#ff4d4d]">●</span> REC
          </span>
          <span>4K 50p</span>
          <span>SMPTE-2110</span>
          <span>48 kHz</span>
        </div>
        <div className="relative mx-auto w-full max-w-[80rem] px-5 pb-36 pt-[150px] md:px-8 md:pt-[180px]">
          <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-[rgb(170_210_245/0.7)]">
            Globalsmart Solution · {lang === "mn" ? "2015 оноос" : "since 2015"}
          </p>
          <h1 className="mt-5 max-w-[760px] text-[34px] font-semibold leading-[1.12] text-[rgb(243_245_248/0.92)] md:text-[50px]">{t(company.title, lang)}</h1>
          <p className="mt-6 max-w-[600px] text-[17px] leading-[1.7] text-[rgb(214_221_229/0.68)] md:text-lg">{t(company.lead, lang)}</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link href={href(lang, ["contact"])} className="soft-btn-blue rounded-full px-[26px] py-3.5 font-semibold">
              {t(company.cta.label, lang)}
            </Link>
            <Link href={href(lang, ["solutions"])} className="soft-btn rounded-full px-[26px] py-3.5 font-medium">
              {lang === "mn" ? "Шийдлүүдийг үзэх" : "See our solutions"}
            </Link>
          </div>
        </div>
        <div className="ah-eq absolute inset-x-0 bottom-0 px-5 md:px-8" aria-hidden="true">
          {BARS.map((b, k) => (
            <span key={k} style={{ animationDelay: b.delay, animationDuration: b.duration }} />
          ))}
        </div>
      </div>

      {/* 2. MOMENTUM 5 banner */}
      <div className={cls(1)} aria-hidden={i !== 1}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${basePath}/products/m5-banner-1280.webp`}
          srcSet={`${basePath}/products/m5-banner-1280.webp 1280w, ${basePath}/products/m5-banner-2560.webp 2560w`}
          sizes="100vw"
          alt={m5.imageAlt ?? "Sennheiser MOMENTUM 5 Wireless"}
          className="absolute inset-0 h-full w-full object-cover object-[30%_50%]"
        />
        <h2 className="sr-only">{t(m5.title, lang)}</h2>
        <p className="sr-only">{t(m5.lead, lang)}</p>
        <div className="absolute bottom-16 left-5 md:bottom-auto md:left-[10%] md:top-[74%]">
          <a href={m5.cta.href as string} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-white px-6 py-3.5 font-semibold text-[#07090d] hover:bg-white/90">
            {t(m5.cta.label, lang)} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* 3. Blackmagic Ethernet Switch 820 */}
      <div className={`${cls(2)} bg-[radial-gradient(ellipse_at_70%_60%,#15283c,#05070b_70%)]`} aria-hidden={i !== 2}>
        <div className="mx-auto flex w-full max-w-[80rem] flex-wrap items-center gap-10 px-5 pb-20 pt-[130px] md:px-8">
          <div className="min-w-0 flex-[1_1_440px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">{t(bmd.eyebrow!, lang)}</p>
            <h2 className="mt-4 text-[32px] font-semibold leading-[1.12] md:text-[42px]">{t(bmd.title, lang)}</h2>
            <p className="mt-5 text-[17px] text-[#c9d1da]">{t(bmd.lead, lang)}</p>
            {external(bmd.cta.href) ? null : (
              <Link href={href(lang, bmd.cta.href as string[])} className="soft-btn-blue mt-8 inline-block rounded-full px-[26px] py-3.5 font-semibold">
                {t(bmd.cta.label, lang)}
              </Link>
            )}
          </div>
          <div className="min-w-0 flex-[1_1_560px] rounded-[18px] bg-[#eef1f4] p-7 shadow-[0_40px_80px_rgba(0,0,0,.5)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/products/bmd-switch-820-800.webp`}
              srcSet={`${basePath}/products/bmd-switch-820-800.webp 800w, ${basePath}/products/bmd-switch-820-1600.webp 1600w`}
              sizes="(min-width: 1024px) 640px, 90vw"
              alt={bmd.imageAlt ?? ""}
              className="block w-full mix-blend-multiply"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-[22px] left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {heroSlides.map((s, k) => (
          <button
            key={s.id}
            type="button"
            aria-label={`${lang === "mn" ? "Слайд" : "Slide"} ${k + 1}`}
            aria-current={k === i ? "true" : undefined}
            onClick={() => go(k)}
            className={`h-1 rounded-sm transition-all ${k === i ? "w-7 bg-white" : "w-3 bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
