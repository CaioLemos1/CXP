"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
  priority?: boolean;
  quality?: number;
  /** Classe do contêiner (define proporção e bordas). */
  className?: string;
  imageClassName?: string;
  /** Deslocamento máximo em % da altura. */
  strength?: number;
};

/** Foto com parallax suave dentro de uma moldura (somente transform). */
export function ParallaxImage({
  src,
  width,
  height,
  alt,
  sizes,
  priority,
  quality = 82,
  className,
  imageClassName,
  strength = 8,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <m.div className="absolute inset-[-10%_0]" style={reduce ? undefined : { y }}>
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={cn("h-full w-full object-cover", imageClassName)}
        />
      </m.div>
    </div>
  );
}
