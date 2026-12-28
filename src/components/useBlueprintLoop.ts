"use client";

import { useEffect, useRef, useState } from "react";

// Shared auto-loop for the animated blueprints (RoomBlueprint, ProjectorBlueprint):
// draw (`draw` s) → hold (`hold` s) → fade out (`fade` s) → bump `run` so the drawing remounts and draws again.
// Waits while something is highlighted (`paused`), stops while the drawing is off screen,
// and never loops for visitors who prefer reduced motion.
export function useBlueprintLoop({ draw, hold = 3, fade = 0.45, paused = false }: { draw: number; hold?: number; fade?: number; paused?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [out, setOut] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t1 = setTimeout(() => setOut(true), (draw + hold) * 1000);
    const t2 = setTimeout(() => {
      setRun((r) => r + 1);
      setOut(false);
    }, (draw + hold + fade) * 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [run, paused, visible, draw, hold, fade]);

  return { ref, run, out, fade };
}
