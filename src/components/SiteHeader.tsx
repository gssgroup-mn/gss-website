"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, pages, ui, type Locale, type Text } from "@/content/site";
import { href, otherLocale, t } from "@/lib/i18n";
import Logo from "@/components/Logo";

// Design A header: no bar or border, just a soft tinted blur that fades out at its lower edge so it
// melts into the picture below. On the home page it sits over the hero slider.
// Planning tools: the director keeps only the LED calculator for now; the others come later.
const TOOLS_LABEL: Text = { mn: "Төлөвлөх хэрэгсэл", en: "Planning tools" };
const SENNHEISER = { path: "solutions/sennheiser-hearing", title: { mn: "Sennheiser Hearing", en: "Sennheiser Hearing" } satisfies Text };

type NavItem = { key: string; path: string[]; title: Text };

export default function SiteHeader({ lang }: { lang: Locale }) {
  const pathname = usePathname() || `/${lang}/`;
  const [open, setOpen] = useState(false);
  const isHome = /^\/(mn|en)\/?$/.test(pathname);

  const switchHref = pathname.replace(/^\/(mn|en)(?=\/|$)/, `/${otherLocale(lang)}`);
  const title = (slug: string) => pages.find((p) => p.slug === slug)!.title;
  const nav: NavItem[] = [
    { key: "solutions", path: ["solutions"], title: title("solutions") },
    { key: "tools", path: ["led-calculator"], title: TOOLS_LABEL },
    { key: "projects", path: ["projects"], title: title("projects") },
    { key: "about", path: ["about"], title: title("about") },
    { key: "sennheiser", path: SENNHEISER.path.split("/"), title: SENNHEISER.title },
  ];

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (item: NavItem) => {
    const p = `/${lang}/${item.path.join("/")}`;
    if (item.key === "solutions") return pathname.startsWith(p) && !pathname.startsWith(`/${lang}/${SENNHEISER.path}`);
    return pathname.startsWith(p);
  };

  return (
    <header className={`site-header sticky top-0 z-40 ${isHome ? "-mb-[84px]" : ""}`}>
      <div className="site-header-bg" aria-hidden="true" />
      <div className="relative mx-auto flex h-[84px] w-full max-w-[80rem] items-center gap-5 px-5 md:px-8">
        <Link href={href(lang)} className="flex shrink-0 items-center" aria-label={`${company.short} — ${t(ui.home, lang)}`}>
          <Logo className="h-9 w-auto text-white" />
        </Link>

        <nav className="ml-auto hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) => (
              <li key={item.key}>
                <Link
                  href={href(lang, item.path)}
                  className="nav-pill whitespace-nowrap text-[15px] font-medium text-ink"
                  aria-current={isActive(item) ? "page" : undefined}
                >
                  {t(item.title, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 whitespace-nowrap lg:flex">
          <Link href={switchHref} className="px-2 text-sm text-steel hover:text-ink" hrefLang={otherLocale(lang)}>
            {lang === "mn" ? "EN" : "MN"}
          </Link>
          <a
            href={company.store}
            target="_blank"
            rel="noopener"
            title="globalstore.mn"
            aria-label={`${t(ui.store, lang)} — globalstore.mn`}
            className="soft-btn flex h-[42px] w-[42px] items-center justify-center rounded-full"
          >
            <BagIcon className="h-[18px] w-[18px]" />
          </a>
          <Link href={href(lang, ["contact"])} className="soft-btn rounded-full px-5 py-2.5 text-[15px] font-semibold">
            {t(ui.quote, lang)}
          </Link>
        </div>

        <button
          type="button"
          className="soft-btn ml-auto rounded-full px-4 py-2 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? t(ui.close, lang) : t(ui.menu, lang)}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="relative border-t border-line bg-night/95 backdrop-blur lg:hidden">
          <nav className="container-site py-4" aria-label="Mobile">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={href(lang, item.path)}
                    className="block py-2.5 font-display text-lg text-ink"
                    aria-current={isActive(item) ? "page" : undefined}
                  >
                    {t(item.title, lang)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-sm">
              <Link href={switchHref} className="text-steel" hrefLang={otherLocale(lang)}>
                {t(ui.language, lang)}
              </Link>
              <a href={company.store} target="_blank" rel="noopener" className="flex items-center gap-2 text-ink">
                <BagIcon className="h-5 w-5" /> globalstore.mn
              </a>
              <Link href={href(lang, ["contact"])} className="soft-btn w-full rounded-full px-4 py-3 text-center font-semibold">
                {t(ui.quote, lang)}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function BagIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 7h12l-1 13H7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}
