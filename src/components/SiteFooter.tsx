import Link from "next/link";
import { company, pages, ui, type Locale } from "@/content/site";
import { href, t } from "@/lib/i18n";
import { contact } from "@/content/profile";
import Logo from "@/components/Logo";

const L = {
  tagline: {
    mn: "Глобал Нэгдэл группийн мэргэжлийн дуу, дүрсний компани.",
    en: "The professional audio-visual company of Global Negdel Group.",
  },
  company: { mn: "Компани", en: "Company" },
  contact: { mn: "Холбоо барих", en: "Contact" },
  showroom: { mn: "Шоурүм", en: "Showroom" },
};

const social = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1FJwMxwyCC/",
    icon: <path d="M16 4h-2.2A3.8 3.8 0 0 0 10 7.8V20M7 11h8" strokeLinecap="round" />,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/gssmongolia",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="16.9" cy="7.1" r="0.6" fill="currentColor" />
      </>
    ),
  },
];

export default function SiteFooter({ lang }: { lang: Locale }) {
  const solutions = pages.find((p) => p.slug === "solutions")!;
  const title = (slug: string) => pages.find((p) => p.slug === slug)!.title;
  const leaves = solutions.children!.flatMap((g) => (g.children ?? []).map((c) => ({ path: ["solutions", g.slug, c.slug], title: c.title })));
  const links = [
    { path: ["about"], title: title("about") },
    { path: ["projects"], title: title("projects") },
    { path: ["partners"], title: title("partners") },
    { path: ["news"], title: title("news") },
    { path: ["about", "showroom"], title: L.showroom },
    { path: ["contact"], title: title("contact") },
  ];

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid w-full max-w-[80rem] gap-10 px-5 py-12 text-sm text-steel md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <Logo className="h-9 w-auto text-white" />
          <p className="mt-4 max-w-xs">{t(L.tagline, lang)}</p>
          <ul className="mt-6 flex gap-3">
            {social.map((x) => (
              <li key={x.name}>
                <a
                  href={x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GSS ${x.name}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white/50 hover:bg-white/5 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                    {x.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav className="md:col-span-3" aria-label={t(solutions.title, lang)}>
          <p className="font-semibold text-ink">{t(solutions.title, lang)}</p>
          <ul className="mt-3 space-y-2">
            {leaves.map((x) => (
              <li key={x.path.join("/")}>
                <Link href={href(lang, x.path)} className="hover:text-ink">
                  {t(x.title, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="md:col-span-2" aria-label={t(L.company, lang)}>
          <p className="font-semibold text-ink">{t(L.company, lang)}</p>
          <ul className="mt-3 space-y-2">
            {links.map((x) => (
              <li key={x.path.join("/")}>
                <Link href={href(lang, x.path)} className="hover:text-ink">
                  {t(x.title, lang)}
                </Link>
              </li>
            ))}
            <li>
              <a href={company.store} target="_blank" rel="noopener" className="hover:text-ink">
                {t(ui.store, lang)} ↗
              </a>
            </li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="font-semibold text-ink">{t(L.contact, lang)}</p>
          <ul className="mt-3 space-y-2">
            {contact.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="hover:text-ink">
                  {p.text}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-ink">
                {contact.email}
              </a>
            </li>
            <li>{lang === "mn" ? contact.addressMn : contact.address}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[80rem] px-5 pb-7 pt-2 text-xs text-[#6f7b89] md:px-8">© {new Date().getFullYear()} {company.name}</div>
    </footer>
  );
}
