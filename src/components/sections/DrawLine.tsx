"use client";

import { m } from "motion/react";

/** Linha dourada que se desenha ao entrar na tela. */
export function DrawLine({ className }: { className?: string }) {
  return (
    <m.span
      aria-hidden
      className={`block h-px origin-left bg-gradient-to-r from-gold via-gold/60 to-transparent ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
