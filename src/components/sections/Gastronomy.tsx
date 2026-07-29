import { gastronomyCategories, buildWhatsAppLink } from "@/config/site";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function Gastronomy() {
  return (
    <section id="gastronomia" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Sabores da casa</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              Entre a tradição italiana e a sensibilidade brasileira.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-base leading-relaxed text-charcoal/75">
              Massas, risotos, carnes, pizzas artesanais, sobremesas e
              experiências especiais preparadas com atenção a cada detalhe.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {gastronomyCategories.map((category, index) => (
            <Reveal key={category.title} delay={0.08 * index}>
              <div className="group">
                <div className="overflow-hidden rounded-sm">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-105">
                    <PlaceholderImage
                      label={category.placeholderLabel}
                      aspect="aspect-[3/4]"
                    />
                  </div>
                </div>
                <h3 className="mt-5 font-serif text-xl text-charcoal">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
                  {category.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex justify-center">
            <Button href={buildWhatsAppLink()} variant="ghost">
              Consultar experiências da semana
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
