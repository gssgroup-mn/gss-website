"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Endless logo strip drifting left → right. On hover the drift stops and the strip can be moved
 * by hand: mouse wheel or trackpad, or click-and-drag (touch-drag on phones). The content is
 * rendered twice and the offset wraps at one copy's width, so it never runs out.
 */
/** `children` is the list items; `copy` is the same items again (marked decorative), shown right after for the loop. */
export default function Marquee({ children, copy, seconds = 60 }: { children: ReactNode; copy: ReactNode; seconds?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const tr = track.current;
    if (!el || !tr) return;
    // reduced motion: the CSS shows a plain wrapped list instead, so leave it alone
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let half = tr.scrollWidth / 2;
    let x = -half; // same start as the old CSS animation (translateX(-50%))
    let hover = false;
    let drag: { start: number; x0: number; moved: boolean } | null = null;
    let visible = true;
    let last = performance.now();
    let raf = 0;

    const wrap = () => {
      if (half <= 0) return;
      while (x > 0) x -= half;
      while (x <= -half) x += half;
    };
    const paint = () => {
      tr.style.transform = `translate3d(${x}px,0,0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!hover && !drag && visible) {
        x += (half / seconds) * dt;
        wrap();
        paint();
      }
      raf = requestAnimationFrame(tick);
    };

    const onEnter = () => (hover = true);
    const onLeave = () => {
      hover = false;
    };
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      e.preventDefault();
      x -= d;
      wrap();
      paint();
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { start: e.clientX, x0: x, moved: false };
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.start;
      if (Math.abs(dx) > 4) drag.moved = true;
      x = drag.x0 + dx;
      wrap();
      paint();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      el.classList.remove("is-dragging");
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (e.pointerType !== "mouse") hover = false; // touch: resume drifting after the swipe
      if (moved) {
        // swallow the click that ends a drag so a logo link isn't followed by accident
        const stop = (ev: Event) => {
          ev.preventDefault();
          ev.stopPropagation();
        };
        el.addEventListener("click", stop, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 0);
      }
    };
    const onResize = () => {
      const ratio = half ? x / half : -1;
      half = tr.scrollWidth / 2;
      x = ratio * half;
      wrap();
      paint();
    };
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));

    paint();
    io.observe(el);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
    };
  }, [seconds]);

  return (
    <div ref={box} className="brand-marquee">
      <div ref={track} className="brand-marquee-track">
        <ul className="flex shrink-0 items-center">{children}</ul>
        <ul aria-hidden="true" className="flex shrink-0 items-center">
          {copy}
        </ul>
      </div>
    </div>
  );
}
