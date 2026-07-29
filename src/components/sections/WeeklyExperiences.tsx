import { weeklyExperiences, buildWhatsAppLink } from "@/config/site";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function WeeklyExperiences() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Programação</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              Escolha o seu momento na Josephina.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {weeklyExperiences.map((exp, index) => (
            <Reveal key={exp.day} delay={0.08 * index}>
              <div className="flex h-full flex-col justify-between rounded-sm border border-charcoal/10 bg-ivory p-7">
                <div>
                  <p className="label-eyebrow text-gold">{exp.day}</p>
                  <h3 className="mt-3 font-serif text-2xl text-charcoal">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    {exp.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-charcoal/10 pt-4 text-sm font-medium text-charcoal/80">
                  {exp.hours}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center gap-6 text-center">
            <p className="max-w-xl text-sm text-charcoal/60">
              Programações e menus especiais podem variar. Consulte a agenda
              atual pelo Instagram ou WhatsApp.
            </p>
            <Button href={buildWhatsAppLink()} variant="primary">
              Consultar disponibilidade
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
