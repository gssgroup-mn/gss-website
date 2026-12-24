"use client";

import { useEffect, useRef, useState } from "react";
import { pages, type Locale } from "@/content/site";
import { t } from "@/lib/i18n";

// Fields map 1:1 to the ERP "Inquiries" list so a web request becomes an Inquiry
// with Source = "Вэбсайт". The endpoint is configured per environment.
// The endpoint is the GSS inquiry Worker, which checks Turnstile and forwards to Power Automate.
const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || "";
const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

// Loads the Turnstile script once per page, however many forms are shown.
let turnstileLoading: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!turnstileLoading) {
    turnstileLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = TURNSTILE_SRC;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        turnstileLoading = null;
        reject(new Error("turnstile"));
      };
      document.head.appendChild(s);
    });
  }
  return turnstileLoading;
}

const L = {
  org: { mn: "Байгууллага эсвэл таны нэр", en: "Organisation or your name" },
  contact: { mn: "Холбогдох хүн", en: "Contact person" },
  phone: { mn: "Утас", en: "Phone" },
  email: { mn: "Имэйл", en: "Email" },
  type: { mn: "Хүсэлтийн төрөл", en: "Request type" },
  types: [
    { v: "quote", mn: "Үнийн санал", en: "Quotation" },
    { v: "service", mn: "Засвар үйлчилгээ", en: "Repair / service" },
    { v: "demo", mn: "Демо захиалах", en: "Demo" },
    { v: "cooperation", mn: "Хамтын ажиллагаа", en: "Cooperation" },
  ],
  interest: { mn: "Сонирхож буй шийдэл", en: "Solution of interest" },
  notSure: { mn: "Мэдэхгүй байна, зөвлөгөө авъя", en: "Not sure yet, I need advice" },
  request: { mn: "Юу хэрэгтэй байна вэ?", en: "What do you need?" },
  requestHint: {
    mn: "Жишээ: 40 хүний хурлын танхимд видео хурлын систем, 12-р сард суурилуулна.",
    en: "Example: video conferencing for a 40-seat meeting room, installed in December.",
  },
  needed: { mn: "Хэзээ хэрэгтэй вэ? (заавал биш)", en: "When do you need it? (optional)" },
  send: { mn: "Хүсэлт илгээх", en: "Send request" },
  sending: { mn: "Илгээж байна…", en: "Sending…" },
  sent: {
    mn: "Хүсэлт хүлээн авлаа. Манай инженер ажлын 1 өдрийн дотор холбогдоно.",
    en: "Request received. An engineer will contact you within one working day.",
  },
  failed: {
    mn: "Хүсэлт илгээгдсэнгүй. Сүлжээгээ шалгаад дахин оролдоно уу, эсвэл утсаар холбогдоно уу.",
    en: "The request was not sent. Check your connection and try again, or call us.",
  },
  human: {
    mn: "«Би робот биш» шалгалтыг дуусгаад дахин илгээнэ үү.",
    en: "Please complete the \u201cI am human\u201d check and send again.",
  },
  number: { mn: "Хүсэлтийн дугаар", en: "Request number" },
  staging: {
    mn: "Туршилтын хувилбар: маягт ERP-тэй холбогдоогүй тул хүсэлт илгээгдээгүй.",
    en: "Staging preview: the form is not yet connected to the ERP, so nothing was sent.",
  },
  required: { mn: "заавал", en: "required" },
} as const;

type Status = "idle" | "sending" | "sent" | "failed" | "staging" | "human";

export default function InquiryForm({ lang, compact = false }: { lang: Locale; compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [inquiryNo, setInquiryNo] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const groups = pages.find((p) => p.slug === "solutions")?.children ?? [];
  const requestRef = useRef<HTMLTextAreaElement>(null);
  const interestRef = useRef<HTMLSelectElement>(null);

  // Tools such as the LED calculator link here with their result, e.g. ?interest=…&request=…
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const req = q.get("request");
    const interest = q.get("interest");
    if (req && requestRef.current && !requestRef.current.value) {
      requestRef.current.value = req.slice(0, 2000);
      // Show the whole prefilled text, e.g. the LED calculator's 7-line result.
      requestRef.current.rows = Math.min(12, Math.max(4, req.split("\n").length + 1));
    }
    if (interest && interestRef.current && [...interestRef.current.options].some((o) => o.value === interest)) {
      interestRef.current.value = interest;
    }
  }, []);

  // Turnstile puts its token in a hidden "cf-turnstile-response" field inside this form.
  useEffect(() => {
    if (!endpoint || !turnstileSiteKey || !widgetRef.current) return;
    let cancelled = false;
    loadTurnstile()
      .then(() => {
        if (cancelled || !widgetRef.current || !window.turnstile || widgetId.current) return;
        widgetId.current = window.turnstile.render(widgetRef.current, {
          sitekey: turnstileSiteKey,
          language: lang,
          theme: "dark",
          size: "flexible",
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [lang]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Keep the form: React clears e.currentTarget once the handler awaits.
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!endpoint) {
      setStatus("staging");
      return;
    }
    if (turnstileSiteKey && !String(data["cf-turnstile-response"] || "")) {
      setStatus("human");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "Вэбсайт", lang }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.ok !== true) throw new Error(String(res.status));
      setInquiryNo(String(out.inquiryNo || ""));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("failed");
    } finally {
      // A Turnstile token is single-use; get a fresh one for the next request.
      if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
    }
  }

  const field = "mt-1 block w-full rounded-lg border border-white/15 bg-[#07090d] px-3.5 py-3 text-base text-ink placeholder:text-steel/70 focus:border-accent focus:outline-none";
  const label = "block text-sm font-medium text-[#b6c0cc]";

  return (
    <form id="inquiry" onSubmit={onSubmit} className="scroll-mt-36 space-y-5" noValidate={false}>
      {/* Spam trap: hidden from people; bots fill it in and the Worker drops the request. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className={label}>
          {t(L.org, lang)} <span className="text-steel font-normal">({t(L.required, lang)})</span>
          <input name="customerName" required autoComplete="organization" className={field} />
        </label>
        <label className={label}>
          {t(L.contact, lang)}
          <input name="contactName" autoComplete="name" className={field} />
        </label>
        <label className={label}>
          {t(L.phone, lang)} <span className="text-steel font-normal">({t(L.required, lang)})</span>
          <input name="contactPhone" type="tel" required inputMode="tel" pattern="[0-9+\-\s]{8,}" autoComplete="tel" className={field} />
        </label>
        <label className={label}>
          {t(L.email, lang)}
          <input name="contactEmail" type="email" autoComplete="email" className={field} />
        </label>
      </div>
      <label className={label}>
        {t(L.type, lang)}
        <select name="requestType" className={field} defaultValue="quote">
          {L.types.map((o) => (
            <option key={o.v} value={o.v}>
              {o[lang]}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        {t(L.interest, lang)}
        <select ref={interestRef} name="interest" className={field} defaultValue="">
          <option value="">{t(L.notSure, lang)}</option>
          {groups.map((g) =>
            g.children?.length ? (
              <optgroup key={g.slug} label={t(g.title, lang)}>
                {g.children
                  .filter((c) => !c.slug.endsWith("-others"))
                  .map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {t(c.title, lang)}
                    </option>
                  ))}
              </optgroup>
            ) : (
              <option key={g.slug} value={g.slug}>
                {t(g.title, lang)}
              </option>
            ),
          )}
        </select>
      </label>
      <label className={label}>
        {t(L.request, lang)} <span className="text-steel font-normal">({t(L.required, lang)})</span>
        <textarea ref={requestRef} name="request" required rows={4} placeholder={t(L.requestHint, lang)} className={field} />
      </label>
      <label className={`${label} max-w-xs`}>
        {t(L.needed, lang)}
        <input name="neededBy" type="date" className={field} />
      </label>

      {endpoint && turnstileSiteKey && <div ref={widgetRef} className="min-h-[65px] max-w-sm" />}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="soft-btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? t(L.sending, lang) : t(L.send, lang)}
          {status !== "sending" && <span aria-hidden="true">→</span>}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" && (
            <>
              {t(L.sent, lang)}
              {inquiryNo && (
                <>
                  {" "}
                  {t(L.number, lang)}: <strong>{inquiryNo}</strong>
                </>
              )}
            </>
          )}
          {status === "human" && <span className="text-tally-dark">{t(L.human, lang)}</span>}
          {status === "failed" && <span className="text-tally-dark">{t(L.failed, lang)}</span>}
          {status === "staging" && <span className="text-steel">{t(L.staging, lang)}</span>}
        </p>
      </div>
    </form>
  );
}
