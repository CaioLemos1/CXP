/** Faixa contínua com as frentes da CXP (pausa ao passar o mouse). */
const ITEMS = ["Crédito", "Consórcios", "Educação Financeira", "Planejamento", "Estratégias Patrimoniais"];

function Sequence({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((item, index) => (
        <li key={item} className="flex items-center">
          <span
            className={
              index % 2 === 0
                ? "heading px-8 text-[clamp(1.6rem,3vw,2.6rem)] italic text-gold-soft"
                : "heading outline-text px-8 text-[clamp(1.6rem,3vw,2.6rem)] text-white/70"
            }
          >
            {item}
          </span>
          {/* seta ascendente, inspirada no "P" da marca */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5 text-gold"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M6 18 18 6M9 6h9v9" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Nossas frentes de atuação"
      className="marquee overflow-hidden border-y border-gold/20 bg-navy py-6"
    >
      <div className="marquee-track flex w-max">
        <Sequence />
        <Sequence hidden />
      </div>
    </section>
  );
}
