import { results } from "@/content/solutions";
import { cn } from "@/lib/cn";
import { CountUp } from "../ui/CountUp";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";

export function ResultsSection() {
  return (
    <section
      id="resultados"
      aria-labelledby="results-title"
      className="relative overflow-hidden bg-navy py-24 text-white sm:py-32"
    >
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-gold-soft">Em números</p>
            <h2 id="results-title" className="heading mt-4 text-[clamp(2.2rem,4vw,3.2rem)]">
              Nossos Resultados
            </h2>
          </div>
          <p className="max-w-sm text-white/70">Uma trajetória construída com relacionamento, método e planejamento.</p>
        </Reveal>

        {/* grade em mosaico */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item, index) => {
            const counts = item.prefix === "+";
            return (
              <Reveal
                as="li"
                key={item.id}
                delay={0.07 * index}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-white/10 bg-navy-2 p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-gold/60",
                  index === 0 && "flex flex-col justify-between lg:row-span-2",
                  index === 3 && "lg:col-span-2",
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                />
                <Icon name={item.icon} className="relative size-8 text-gold" />
                <p className="relative mt-8">
                  {item.prefix && !counts && (
                    <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold-soft">
                      {item.prefix}
                    </span>
                  )}
                  <span
                    className={cn(
                      "heading block font-semibold leading-none",
                      index === 0 ? "text-[clamp(3.6rem,7vw,5.6rem)]" : "text-[clamp(2.8rem,5vw,3.8rem)]",
                    )}
                  >
                    {counts && <span className="text-gold">+</span>}
                    {counts ? <CountUp value={Number(item.value)} /> : item.value}
                  </span>
                  {item.unit && (
                    <span className="mt-3 block text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                      {item.unit}
                    </span>
                  )}
                </p>
                <p className="relative mt-3 max-w-xs text-sm leading-relaxed text-white/70">{item.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
