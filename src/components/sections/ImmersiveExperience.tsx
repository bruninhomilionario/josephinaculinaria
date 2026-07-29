import { ImageIcon } from "lucide-react";
import { experienceDetails } from "@/config/site";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";

export default function ImmersiveExperience() {
  return (
    <section id="experiencia" className="relative overflow-hidden bg-forest py-24 sm:py-32">
      {/* Substituir por foto/vídeo real: jardim à noite, mesas preparadas, serviço de vinho. */}
      <div
        role="img"
        aria-label="Jardim e ambiente noturno da Josephina Culinaria"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
      >
        <ImageIcon className="h-40 w-40 text-ivory" strokeWidth={0.75} />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-8">
        <Reveal>
          <SectionLabel tone="light" className="justify-center">
            Mais do que um jantar
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-5 font-serif text-3xl leading-tight text-ivory sm:text-4xl lg:text-5xl">
            Um ambiente que convida você a ficar.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/80">
            Luz acolhedora, atendimento próximo, boa música e uma atmosfera
            reservada. Na Josephina, cada noite é construída para ser
            aproveitada com calma, presença e boa companhia.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-8 border-t border-cream/10 pt-10 sm:grid-cols-4">
          {experienceDetails.map((detail, index) => (
            <Reveal key={detail} delay={0.08 * index}>
              <p className="font-serif text-lg text-ivory">{detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
