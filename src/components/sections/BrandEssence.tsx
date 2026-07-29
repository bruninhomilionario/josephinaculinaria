import { brandPillars } from "@/config/site";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";

export default function BrandEssence() {
  return (
    <section id="essencia" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <PlaceholderImage
              label="Foto: prato assinatura ou salão da Josephina"
              aspect="aspect-[4/5]"
            />
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <SectionLabel>A essência Josephina</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
                Culinária feita para ser vivida sem pressa.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal/75">
                Na Josephina, cada detalhe é pensado para criar uma
                experiência que vai além do prato. Sabores ítalo-brasileiros,
                atendimento cuidadoso e um ambiente reservado se encontram em
                momentos que merecem ser lembrados.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-8 sm:grid-cols-1">
              {brandPillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={0.1 * (index + 3)}>
                  <div className="flex gap-5 border-t border-charcoal/10 pt-6">
                    <span className="font-serif text-2xl text-gold">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-charcoal">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
