"use client";

import { m, useScroll, useSpring } from "motion/react";

/** Barra dourada fina no topo indicando o progresso da leitura. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <m.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
      style={{ scaleX }}
    />
  );
}
