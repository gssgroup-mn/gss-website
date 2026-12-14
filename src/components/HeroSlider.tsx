"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { heroSlides as slides } from "@/content/hero";
import type { Locale } from "@/content/site";
import { basePath, href, t } from "@/lib/i18n";

// Home page slider. Starts at once and moves on every INTERVAL ms on every device; pauses while
// the mouse is over it or keyboard focus is inside it. No arrows or dots (by request); a swipe
// or the arrow keys still move it. Text is HTML, never baked into images.

const L = {
  label: { mn: "Онцлох мэдээлэл", en: "Highlights" },
} as const;

const INTERVAL = 4500;

export default function HeroSlider({ lang }: { lang: Locale }) {
  const n = slides.length;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const startX = useRef<number | null>(null);

  const running = !hovered && n > 1;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, active, n]);

  const pick = (i: number) => setActive(((i % n) + n) % n);

  return (
    <section
      className="hero relative overflow-hidden bg-white"
      aria-roledescription="carousel"
      aria-label={t(L.label, lang)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget as Node) && setHovered(false)
      }
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") pick(active - 1);
        if (e.key === "ArrowRight") pick(active + 1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 60) pick(active + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hero-track">
        {slides.map((s, i) => {
          const on = i === active;
          const Title = i === 0 ? "h1" : "h2";
          const external = typeof s.cta.href === "string";
          const ctaClass =
            "mt-9 inline-block rounded-md bg-brand px-7 py-3.5 font-semibold text-white hover:brightness-110";
          return (
            <div
              key={s.id}
              className={`hero-slide ${on ? "is-on" : ""} ${s.banner ? "is-banner" : `container-site ${s.image ? (s.wide ? "has-wide" : "has-image") : ""}`}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${n}`}
              aria-hidden={on ? undefined : true}
              inert={!on}
            >
              {s.banner ? (
                <>
                  <div className="hero-banner-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${basePath}/products/${s.banner}-1280.webp`}
                      srcSet={`${basePath}/products/${s.banner}-1280.webp 1280w, ${basePath}/products/${s.banner}-2560.webp 2560w`}
                      sizes="100vw"
                      alt={s.imageAlt ?? ""}
                      loading={i === 0 ? "eager" : "lazy"}
                      draggable={false}
                      className="hero-banner-img"
                    />
                    <Title className="sr-only">{t(s.title, lang)}</Title>
                    <p className="sr-only">{t(s.lead, lang)}</p>
                    <div className="hero-banner-cta">
                      {external ? (
                        <a
                          href={s.cta.href as string}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block rounded-md bg-white px-7 py-3.5 font-semibold text-ink hover:bg-white/90"
                        >
                          {t(s.cta.label, lang)}{" "}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <Link
                          href={href(lang, s.cta.href as string[])}
                          className="inline-block rounded-md bg-white px-7 py-3.5 font-semibold text-ink hover:bg-white/90"
                        >
                          {t(s.cta.label, lang)}
                        </Link>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="hero-text">
                    {s.eyebrow && (
                      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                        {t(s.eyebrow, lang)}
                      </p>
                    )}
                    <Title className="max-w-3xl text-4xl font-bold leading-tight text-ink md:text-5xl">
                      {t(s.title, lang)}
                    </Title>
                    <p className="mt-6 max-w-2xl text-lg text-steel">
                      {t(s.lead, lang)}
                    </p>
                    {external ? (
                      <a
                        href={s.cta.href as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={ctaClass}
                      >
                        {t(s.cta.label, lang)} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <Link
                        href={href(lang, s.cta.href as string[])}
                        className={ctaClass}
                      >
                        {t(s.cta.label, lang)}
                      </Link>
                    )}
                  </div>
                  {s.image && (
                    <div className="hero-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`${basePath}/products/${s.image}-800.webp`}
                        srcSet={`${basePath}/products/${s.image}-800.webp 800w, ${basePath}/products/${s.image}-1600.webp 1600w`}
                        sizes={
                          s.wide
                            ? "(min-width: 1216px) 1000px, 90vw"
                            : "(min-width: 768px) 480px, 70vw"
                        }
                        alt={s.imageAlt ?? ""}
                        loading={i === 0 ? "eager" : "lazy"}
                        draggable={false}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
