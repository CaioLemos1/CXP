import { solutions } from "@/content/solutions";
import { whatsappTopicUrl } from "@/lib/links";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";

export function SolutionsSection() {
  return (
    <section id="solucoes" aria-labelledby="solutions-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <p className="eyebrow text-gold-deep">O que fazemos</p>
            <h2 id="solutions-title" className="heading mt-4 text-[clamp(2.2rem,4vw,3.2rem)] text-navy">
              Nossas Soluções
            </h2>
            <span className="gold-rule mt-6" />
            <p className="mt-6 max-w-sm text-[1.02rem] leading-relaxed text-slate">
              Soluções em crédito, consórcios, educação e planejamento financeiro, de acordo com o seu perfil e
              objetivos.
            </p>
          </Reveal>
        </div>

        <ol className="border-t border-navy/15 lg:col-span-8">
          {solutions.map((item, index) => (
            <Reveal as="li" key={item.id} delay={0.06 * index} className="border-b border-navy/15">
              <a
                href={whatsappTopicUrl(item.title)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={`solucao-${item.id}`}
                className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-x-5 gap-y-2 overflow-hidden px-1 py-8 sm:gap-x-8 sm:px-4"
              >
                {/* fundo que desliza ao passar o mouse */}
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 bg-cream transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
                <span className="heading relative pt-1 text-sm italic text-gold-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative">
                  <span className="flex items-center gap-4">
                    <Icon name={item.icon} className="hidden size-8 shrink-0 text-gold sm:block" />
                    <span className="heading text-[clamp(1.4rem,2.4vw,2rem)] font-semibold text-navy transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                      {item.title}
                    </span>
                  </span>
                  <span className="mt-3 block max-w-xl text-[0.97rem] leading-relaxed text-slate sm:pl-12">
                    {item.text}
                  </span>
                </span>
                <span className="relative inline-flex size-11 items-center justify-center rounded-full border border-navy/20 text-navy transition-[background-color,border-color,transform] duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold">
                  <Icon name="arrow-up-right" className="size-4" />
                </span>
                <span className="sr-only"> — saiba mais sobre {item.title} no WhatsApp (abre em nova aba)</span>
              </a>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
