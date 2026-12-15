import { siteConfig } from "@/config/site";
import { whatsappPersonUrl } from "@/lib/links";
import { Icon } from "../ui/Icon";
import { ParallaxImage } from "../ui/ParallaxImage";
import { WhatsAppButton } from "../ui/WhatsAppButton";

/** Linhas curvas douradas decorativas. */
function GoldCurves({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 1200 700" fill="none" preserveAspectRatio="none">
      <path d="M-50 640C220 550 420 600 640 440S980 120 1260 90" stroke="url(#hero-g)" strokeWidth="1.2" />
      <path
        d="M-50 690C260 620 480 660 700 510S1010 210 1260 170"
        stroke="url(#hero-g)"
        strokeWidth="0.8"
        opacity="0.6"
      />
      <defs>
        <linearGradient id="hero-g" x1="0" x2="1200" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c8a462" stopOpacity="0" />
          <stop offset="0.45" stopColor="#c8a462" stopOpacity="0.5" />
          <stop offset="1" stopColor="#c8a462" stopOpacity="0.05" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const lines = [
  { text: "Antes do crédito,", accent: false },
  { text: "vem o", accent: false },
  { text: "conhecimento.", accent: true },
];

export function HeroSection() {
  const photo = siteConfig.images.hero;
  const pedro = siteConfig.team[0];
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[radial-gradient(60rem_40rem_at_10%_0%,#1c3350_0%,#0e1b2c_62%)] text-white"
    >
      <GoldCurves className="pointer-events-none absolute inset-0 h-full w-full" />
      {/* monograma gigante vazado ao fundo */}
      <span
        aria-hidden
        className="heading outline-text pointer-events-none absolute -bottom-[0.18em] -left-[0.04em] select-none text-[34vw] leading-none text-white/[0.06] lg:text-[22vw]"
      >
        CXP
      </span>

      <div className="container-x relative grid items-center gap-12 pb-20 pt-32 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-36">
        <div className="lg:col-span-6">
          <p className="eyebrow animate-[fade-up_0.9s_var(--ease-out-expo)_both] text-[0.7rem] text-gold-soft sm:text-[0.78rem]">
            Crédito · Consórcios · Educação · Planejamento
          </p>
          <h1 id="hero-title" className="heading mt-6 text-[clamp(2.4rem,4.7vw,4.5rem)] leading-[1.04]">
            {lines.map((line, index) => (
              <span key={line.text} className="line-mask whitespace-nowrap">
                <span style={{ animationDelay: `${0.12 + index * 0.12}s` }}>
                  {line.accent ? <em className="font-semibold italic text-gold">{line.text}</em> : line.text}
                  {/* espaço real entre as linhas para leitores de tela e cópia do texto */}
                  {index < lines.length - 1 && " "}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-md animate-[fade-up_0.9s_var(--ease-out-expo)_0.5s_both] text-[1.08rem] leading-relaxed text-white/80">
            Seu futuro financeiro começa com boas decisões.
          </p>
          <div className="mt-10 flex animate-[fade-up_0.9s_var(--ease-out-expo)_0.6s_both] flex-col items-stretch gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <a
              href="#solucoes"
              className="group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-md border border-white/25 px-7 font-semibold text-white transition-colors duration-300 hover:border-gold hover:text-gold-soft"
            >
              Conheça nossas soluções
              <Icon name="arrow-right" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            {pedro && (
              <WhatsAppButton
                trackingId="hero"
                href={whatsappPersonUrl(pedro.whatsapp)}
                size="lg"
                className="whitespace-nowrap"
              >
                Falar com um especialista
              </WhatsAppButton>
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-[fade-up_1.1s_var(--ease-out-expo)_0.25s_both] lg:col-span-5 lg:col-start-8 lg:max-w-none">
          <div aria-hidden className="absolute -right-4 -top-4 h-full w-full rounded-[1.75rem] border border-gold/50" />
          <ParallaxImage
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={`${siteConfig.people.founder}, fundador da CXP, em frente ao logotipo da empresa`}
            sizes="(min-width: 1024px) 40vw, 28rem"
            priority
            quality={85}
            strength={6}
            className="aspect-[4/5] rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
            imageClassName="object-[30%_40%]"
          />
          {/* selos flutuantes com dados do portfólio */}
          <div className="glass absolute -left-4 bottom-10 rounded-xl px-5 py-4 motion-safe:animate-[float-y_6s_ease-in-out_infinite] sm:-left-10 lg:-left-6 xl:-left-10">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-gold-soft">Desde</p>
            <p className="heading text-3xl font-semibold leading-none">2017</p>
            <p className="mt-1 text-xs text-white/75">Porto Velho – RO</p>
          </div>
          <div className="glass absolute -right-3 top-10 rounded-xl px-5 py-4 motion-safe:animate-[float-y_7s_ease-in-out_1s_infinite] sm:-right-8">
            <p className="heading text-3xl font-semibold leading-none">
              <span className="text-gold">+</span>20
            </p>
            <p className="mt-1 max-w-[9rem] text-xs leading-snug text-white/75">instituições entre bancos e fintechs</p>
          </div>
        </div>
      </div>

      <a
        href="#solucoes"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-gold-soft lg:flex"
      >
        <span>
          Role<span className="sr-only"> até as soluções</span>
        </span>
        <span
          aria-hidden
          className="h-10 w-px origin-top bg-gradient-to-b from-gold to-transparent motion-safe:animate-[float-y_2.4s_ease-in-out_infinite]"
        />
      </a>
    </section>
  );
}
