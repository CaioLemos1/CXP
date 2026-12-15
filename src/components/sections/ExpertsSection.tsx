import type { TeamMember } from "@/config/site";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { formatPhoneBR } from "@/lib/format";
import { whatsappPersonUrl } from "@/lib/links";
import { ParallaxImage } from "../ui/ParallaxImage";
import { Reveal } from "../ui/Reveal";
import { WhatsAppButton } from "../ui/WhatsAppButton";

/** Um tópico por especialista, com foto grande e layout espelhado. */
function ExpertTopic({ person, reverse }: { person: TeamMember; reverse: boolean }) {
  const [first, ...rest] = person.name.split(" ");
  return (
    <article
      id={person.id}
      aria-labelledby={`${person.id}-nome`}
      className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
    >
      <Reveal
        className={cn(
          "relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none",
          reverse && "lg:order-2 lg:col-start-8",
        )}
      >
        <div
          aria-hidden
          className={cn(
            "absolute -top-4 h-full w-full rounded-[1.75rem] border border-gold/60",
            reverse ? "-left-4" : "-right-4",
          )}
        />
        <ParallaxImage
          src={person.photo.src}
          width={person.photo.width}
          height={person.photo.height}
          alt={`Retrato de ${person.name}`}
          sizes="(min-width: 1024px) 36vw, 24rem"
          className="aspect-[4/5] rounded-[1.75rem] bg-navy shadow-[0_40px_80px_-35px_rgba(14,27,44,0.6)]"
          imageClassName="object-[50%_20%]"
        />
      </Reveal>

      <Reveal delay={0.08} className={cn("lg:col-span-7", reverse && "lg:order-1 lg:col-span-6 lg:col-start-1")}>
        <ul className="flex flex-wrap gap-2">
          {person.roles.map((role) => (
            <li
              key={role}
              className="rounded-full border border-gold/60 px-3 py-1 text-xs font-semibold text-gold-deep"
            >
              {role}
            </li>
          ))}
        </ul>
        <h3 id={`${person.id}-nome`} className="heading mt-6 text-[clamp(2.6rem,5.4vw,4.4rem)] leading-none text-navy">
          {first} <em className="font-semibold italic text-gold-deep">{rest.join(" ")}</em>
        </h3>
        <p className="mt-6 max-w-xl text-[1.03rem] leading-relaxed text-slate">{person.bio}</p>

        <ol className="mt-8 grid gap-6 border-t border-navy/15 pt-6 sm:grid-cols-3">
          {person.pillars.map((pillar, index) => (
            <li key={pillar.title}>
              <span className="heading text-sm italic text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
              <h4 className="mt-1 font-semibold text-navy">{pillar.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">{pillar.text}</p>
            </li>
          ))}
        </ol>

        <blockquote className="heading mt-8 border-l-2 border-gold pl-5 text-[1.15rem] italic leading-snug text-navy">
          “{person.quote}”
        </blockquote>

        {person.credentials.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {person.credentials.map((credential) => (
              <li key={credential} className="rounded-md bg-navy px-3 py-1.5 text-xs font-semibold text-gold-soft">
                {credential}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <WhatsAppButton trackingId={`especialista-${person.id}`} href={whatsappPersonUrl(person.whatsapp)} arrow>
            Falar com {first}
          </WhatsAppButton>
          <span className="text-sm text-slate">{formatPhoneBR(person.whatsapp)}</span>
        </div>
      </Reveal>
    </article>
  );
}

export function ExpertsSection() {
  return (
    <section id="especialistas" aria-labelledby="experts-title" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mb-16 max-w-2xl lg:mb-24">
          <p className="eyebrow text-gold-deep">Especialistas</p>
          <h2 id="experts-title" className="heading mt-4 text-[clamp(2.2rem,4vw,3.2rem)] text-navy">
            Quem conduz a sua estratégia
          </h2>
          <span className="gold-rule mt-6" />
        </Reveal>
        <div className="grid gap-24 lg:gap-32">
          {siteConfig.team.map((person, index) => (
            <ExpertTopic key={person.id} person={person} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
