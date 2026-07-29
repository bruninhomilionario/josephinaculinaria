import { ChevronDown, ImageIcon } from "lucide-react";
import { business, buildWhatsAppLink } from "@/config/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-gradient-to-br from-olive-dark via-olive to-forest"
    >
      {/* Substituir por foto/vídeo real: fachada ao entardecer, jardim ou mesa preparada à noite. */}
      <div
        role="img"
        aria-label="Ambiente da Josephina Culinaria ao entardecer"
        className="absolute inset-0 flex items-center justify-center"
      >
        <ImageIcon
          className="h-10 w-10 text-cream/20"
          strokeWidth={1}
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 sm:px-8 sm:pb-28">
        <Reveal>
          <p className="label-eyebrow text-gold">
            Culinária Ítalo-Brasileira em Lençóis Paulista
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.1] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
            Aqui, o tempo desacelera e as lembranças ganham sabor.
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
            Uma experiência gastronômica reservada e intimista, criada para
            transformar cada encontro em uma memória especial.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href={buildWhatsAppLink()} variant="primary">
              Reservar uma mesa
            </Button>
            <Button href="#essencia" variant="secondary" className="text-ivory">
              Descobrir a Josephina
            </Button>
          </div>
        </Reveal>

        {business.googleRating.confirmed && (
          <Reveal delay={0.4}>
            <p className="mt-8 text-xs tracking-wide text-cream/70 sm:text-sm">
              {business.googleRating.value}/{business.googleRating.outOf} no
              Google <span className="text-gold/60">•</span> Ambiente
              reservado <span className="text-gold/60">•</span> Reservas pelo
              WhatsApp
            </p>
          </Reveal>
        )}
      </div>

      <a
        href="#essencia"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:flex"
      >
        <ChevronDown
          className="h-6 w-6 animate-bounce text-cream/70"
          strokeWidth={1.25}
        />
      </a>
    </section>
  );
}
