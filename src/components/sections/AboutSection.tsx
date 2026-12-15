import { siteConfig } from "@/config/site";
import { timeline } from "@/content/solutions";
import { ParallaxImage } from "../ui/ParallaxImage";
import { Reveal } from "../ui/Reveal";
import { DrawLine } from "./DrawLine";

/**
 * Quem Somos: a história do casal fundador.
 * Fontes: portfólio institucional anterior (fundação da CP Assessoria e o "X")
 * e Portfólio Comercial 3.0 (propósito e trajetória).
 */
export function AboutSection() {
  const photo = siteConfig.images.couple;
  const { founder, cofounder } = siteConfig.people;
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-[radial-gradient(60rem_40rem_at_90%_10%,#1c3350_0%,#0e1b2c_60%)] py-24 text-white sm:py-32"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <div aria-hidden className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-[1.75rem] border border-gold/60" />
          <ParallaxImage
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={`${founder} e ${cofounder}, fundadores da CXP Crédito & Investimentos`}
            sizes="(min-width: 1024px) 36vw, 24rem"
            className="aspect-[4/5] rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
            imageClassName="object-[50%_35%]"
          />
          <p className="glass absolute -right-3 bottom-8 rounded-xl px-5 py-3 text-sm sm:-right-8">
            <span className="heading block text-lg">{founder}</span>
            <span className="heading block text-lg italic text-gold-soft">&amp; {cofounder}</span>
          </p>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-gold-soft">Quem Somos</p>
            <h2 id="about-title" className="heading mt-4 text-[clamp(2.2rem,4.2vw,3.4rem)]">
              Uma história construída <em className="font-semibold italic text-gold">a dois.</em>
            </h2>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-white/80">
              A CXP Crédito &amp; Investimentos nasceu com o propósito de transformar conhecimento financeiro em
              oportunidades de crescimento e construção patrimonial.
            </p>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-white/80">
              Tudo começou quando {founder} e sua companheira, {cofounder}, fundaram a CP Assessoria. Com a expansão dos
              serviços, a empresa ganhou novas frentes de atuação.
            </p>
          </Reveal>

          {/* CP + X = CXP */}
          <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p aria-hidden className="heading flex items-baseline text-[clamp(3.2rem,7vw,5.5rem)] leading-none">
              <span>C</span>
              <span className="mx-1 inline-block italic text-gold motion-safe:animate-[fade-up_1.2s_var(--ease-out-expo)_both]">
                X
              </span>
              <span>P</span>
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-white/75">
              O “X” foi incorporado à sigla CP para simbolizar a diversificação e deu origem à CXP Crédito &amp;
              Investimentos.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <h3 className="text-[0.75rem] font-semibold uppercase tracking-[0.28em] text-gold-soft">
              Nossa trajetória
            </h3>
            <div className="relative mt-6">
              <DrawLine className="absolute left-0 right-0 top-[0.45rem] hidden sm:block" />
              <ol className="grid gap-6 sm:grid-cols-3">
                {timeline.map((step) => (
                  <li key={step.id} className="relative border-l border-gold/50 pl-4 sm:border-l-0 sm:pl-0 sm:pt-6">
                    <span
                      aria-hidden
                      className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-gold sm:left-0 sm:top-0"
                    />
                    <span className="heading block text-2xl font-semibold">{step.label}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/75">{step.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
