import { Quote } from "lucide-react";
import { business, testimonials } from "@/config/site";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function Testimonials() {
  const { googleRating } = business;

  return (
    <section id="avaliacoes" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionLabel className="justify-center">
              Quem viveu, recomenda
            </SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              Experiências que permanecem na memória.
            </h2>
          </Reveal>

          {googleRating.confirmed && (
            <Reveal delay={0.2}>
              <p className="mt-6 font-serif text-2xl text-olive-dark">
                {googleRating.value}/{googleRating.outOf} no Google
                <span className="ml-2 text-sm font-sans text-charcoal/50">
                  ({googleRating.reviewCount} avaliações)
                </span>
              </p>
            </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={0.1 * index}>
              <figure className="flex h-full flex-col rounded-sm border border-charcoal/10 bg-ivory p-8">
                <Quote
                  className="h-6 w-6 text-gold/70"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-charcoal/80">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-charcoal/10 pt-4 text-sm font-medium text-charcoal">
                  {testimonial.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {googleRating.confirmed && googleRating.profileUrl && (
          <Reveal delay={0.3}>
            <div className="mt-12 flex justify-center">
              <Button href={googleRating.profileUrl} variant="ghost">
                Ver avaliações no Google
              </Button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
