import { brandGroups } from "@/content/brands";
import type { Locale } from "@/content/site";
import { basePath, t } from "@/lib/i18n";

/** Logo wall for the Partner Brands page: each brand's own logo on a neutral tile. */
export function PartnerBrands({ lang }: { lang: Locale }) {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="space-y-12">
        {brandGroups.map((g) => (
          <div key={g.title.en}>
            <h2 className="text-xl font-bold">{t(g.title, lang)}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {g.brands.map((b) => {
                const body = (
                  <>
                    <span className={`flex h-16 w-full items-center justify-center rounded-md ${b.dark ? "bg-night px-3" : ""}`}>
                      {b.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`${basePath}/brands/${b.logo}`} alt={b.name} className="max-h-12 max-w-[85%] object-contain" />
                      ) : (
                        <span className="text-lg font-bold tracking-wide text-ink/70">{b.name}</span>
                      )}
                    </span>
                    {b.logo && <span className="mt-3 text-sm text-steel">{b.name}</span>}
                  </>
                );
                const cls = "flex h-full flex-col items-center rounded-lg border border-line bg-surface px-4 py-5 text-center";
                return (
                  <li key={b.name}>
                    {b.site ? (
                      <a href={b.site} target="_blank" rel="noopener noreferrer" className={`${cls} transition-colors hover:border-accent`}>
                        {body}
                      </a>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
