"use client";

import { MotionConfig, motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Site-wide scroll reveal (fade up). Use:
//   <Reveal>            one element: rises 24px and fades in once it scrolls into view
//   <RevealGroup> + <RevealItem>   card grids: the items come in one after another, 0.1 s apart
// Every reveal runs once, when 15% of the element is visible. <MotionProvider> (in the layout)
// turns the movement off for visitors whose device asks for reduced motion.
// Hero sections at the top of a page are left out on purpose: they are already on screen.

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay } }),
};

type Tag = "div" | "section" | "li" | "ul" | "ol" | "h2" | "p";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  id,
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const M = motion[as];
  return (
    <M
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={fadeUp}
      custom={delay}
    >
      {children}
    </M>
  );
}

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export function RevealGroup({ children, as = "div", className }: { children: ReactNode; as?: Tag; className?: string }) {
  const M = motion[as];
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} variants={group}>
      {children}
    </M>
  );
}

/** One card in a RevealGroup. Its single child is stretched to the item's full height, so cards in a row stay even. */
export function RevealItem({
  children,
  as = "div",
  className = "",
  stretch = true,
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
  stretch?: boolean;
}) {
  const M = motion[as];
  return (
    <M className={`${stretch ? "[&>*]:h-full" : ""} ${className}`} variants={fadeUp}>
      {children}
    </M>
  );
}
