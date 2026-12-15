import { sennheiserCategories as cats, sennheiserIntro as intro } from "@/content/sennheiser";
import type { Locale } from "@/content/site";
import { basePath, t } from "@/lib/i18n";

// Below the showcase: the brand introduction, then one row per product category
// (picture on alternate sides). Text comes from src/content/sennheiser.ts.
export default function SennheiserInfo({ lang }: { lang: Locale }) {
  return (
    <>
      <section className="bg-surface">
        <div className="container-site border-t border-line py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-ink md:text-4xl">{t(intro.title, lang)}</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-steel">
              {intro.body[lang].map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-8 font-semibold text-ink">{t(intro.closing, lang)}</p>
          </div>
        </div>
      </section>

      <section className="bg-surface pb-20 md:pb-28">
        <div className="container-site">
          <h2 className="sh-title text-center uppercase" style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
            {t(intro.categoriesTitle, lang)}
          </h2>
          <ol className="mt-12 space-y-16 md:mt-16 md:space-y-24">
            {cats.map((c, i) => (
              <li key={c.id} id={c.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                <div className={`mx-auto w-full max-w-md ${i % 2 ? "md:order-2" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${basePath}/products/${c.image}-800.webp`}
                    srcSet={`${basePath}/products/${c.image}-800.webp 800w, ${basePath}/products/${c.image}-1600.webp 1600w`}
                    sizes="(min-width: 768px) 448px, 90vw"
                    alt={c.title}
                    loading="lazy"
                    className="aspect-square w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold tabular-nums text-steel">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="sh-name is-active mt-2 text-3xl uppercase leading-tight md:text-4xl">{c.title}</h3>
                  {c.tagline && <p className="mt-3 text-lg font-semibold text-ink">{t(c.tagline, lang)}</p>}
                  <div className="mt-5 space-y-4 leading-relaxed text-steel">
                    {c.body[lang].map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
