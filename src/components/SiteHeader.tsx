"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, pages, ui, type Locale, type Text } from "@/content/site";
import { href, otherLocale, t } from "@/lib/i18n";
import Logo from "@/components/Logo";
import ToolIcon from "@/components/ToolIcon";
import { soonLabel, tools, toolsLabel } from "@/content/tools";

// Design A header: no bar or border, just a soft tinted blur that fades out at its lower edge so it
// melts into the picture below. On the home page it sits over the hero slider.
// Planning tools open a small menu: the LED calculator is live, the others show "Coming soon".
const TOOLS_LABEL: Text = toolsLabel;
const SENNHEISER = { path: "solutions/sennheiser-hearing", title: { mn: "Sennheiser Hearing", en: "Sennheiser Hearing" } satisfies Text };

type NavItem = { key: string; path: string[]; title: Text };

export default function SiteHeader({ lang }: { lang: Locale }) {
  const pathname = usePathname() || `/${lang}/`;
  const [open, setOpen] = useState(false);
  const isHome = /^\/(mn|en)\/?$/.test(pathname);
  // About page: the header lies clear over the hero photo and turns solid dark once the page scrolls.
  const isClearTop = /^\/(mn|en)\/about\/?$/.test(pathname);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!isClearTop) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isClearTop]);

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

  const toolActive = tools.some((x) => pathname.startsWith(`/${lang}/${x.slug}`));
  const isActive = (item: NavItem) => {
    const p = `/${lang}/${item.path.join("/")}`;
    if (item.key === "solutions") return pathname.startsWith(p) && !pathname.startsWith(`/${lang}/${SENNHEISER.path}`);
    return pathname.startsWith(p);
  };

  return (
    <header
      className={`site-header sticky top-0 z-40 ${isHome || isClearTop ? "-mb-[84px]" : ""} ${isClearTop ? (scrolled ? "is-solid" : "is-clear") : ""}`}
    >
      <div className="site-header-bg" aria-hidden="true" />
      <div className="relative mx-auto flex h-[84px] w-full max-w-[80rem] items-center gap-5 px-5 md:px-8">
        <Link href={href(lang)} className="flex shrink-0 items-center" aria-label={`${company.short} — ${t(ui.home, lang)}`}>
          <Logo className="h-9 w-auto text-white" />
        </Link>

        <nav className="ml-auto hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) =>
              item.key === "tools" ? (
                <li key={item.key} className="group relative">
                  <Link
                    href={href(lang, item.path)}
                    className="nav-pill !inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-medium text-ink"
                    aria-current={toolActive ? "page" : undefined}
                    aria-haspopup="true"
                  >
                    {t(item.title, lang)}
                    <svg viewBox="0 0 12 12" className="h-3 w-3 opacity-60 transition group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true">
                      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[370px] -translate-x-1/2 pt-3 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-2xl border border-white/10 bg-[#0d1118]/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                      {tools.map((x) => (
                        <li key={x.slug}>
                          <Link
                            href={href(lang, [x.slug])}
                            className="flex items-start gap-3.5 rounded-xl px-3.5 py-3 transition-colors hover:bg-white/[0.06]"
                            aria-current={pathname.startsWith(`/${lang}/${x.slug}`) ? "page" : undefined}
                          >
                            <ToolIcon icon={x.icon} />
                            <span className="min-w-0">
                              <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                                {t(x.title, lang)}
                                {!x.ready && <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 px-2 py-0.5 text-[11px] font-medium text-steel">{t(soonLabel, lang)}</span>}
                              </span>
                              <span className="mt-0.5 block text-[13px] leading-snug text-steel">{t(x.desc, lang)}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.key}>
                  <Link
                    href={href(lang, item.path)}
                    className="nav-pill whitespace-nowrap text-[15px] font-medium text-ink"
                    aria-current={isActive(item) ? "page" : undefined}
                  >
                    {t(item.title, lang)}
                  </Link>
                </li>
              ),
            )}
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
              {nav.map((item) =>
                item.key === "tools" ? (
                  <li key={item.key}>
                    <p className="py-2.5 font-display text-lg text-ink">{t(item.title, lang)}</p>
                    <ul className="mb-1 ml-1 space-y-0.5 border-l border-line pl-4">
                      {tools.map((x) => (
                        <li key={x.slug}>
                          <Link href={href(lang, [x.slug])} className="flex items-center gap-2 py-2 text-[15px] text-[#c9d1da]">
                            {t(x.title, lang)}
                            {!x.ready && <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-steel">{t(soonLabel, lang)}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.key}>
                    <Link
                      href={href(lang, item.path)}
                      className="block py-2.5 font-display text-lg text-ink"
                      aria-current={isActive(item) ? "page" : undefined}
                    >
                      {t(item.title, lang)}
                    </Link>
                  </li>
                ),
              )}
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
