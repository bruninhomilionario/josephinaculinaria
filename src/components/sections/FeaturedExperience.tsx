import { featuredExperience, business } from "@/config/site";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function FeaturedExperience() {
  const event = featuredExperience;

  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="grid overflow-hidden rounded-sm border border-charcoal/10 lg:grid-cols-2">
            <PlaceholderImage
              label={event.active ? event.backgroundLabel : "Foto: próxima experiência especial"}
              aspect="aspect-[4/3] lg:aspect-auto lg:h-full"
              className="rounded-none"
            />

            <div className="flex flex-col justify-center bg-olive-dark p-9 text-ivory sm:p-12">
              {event.active ? (
                <>
                  <p className="label-eyebrow text-gold">{event.date}</p>
                  <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                    {event.title}
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-cream/85">
                    {event.description}
                  </p>
                  {event.includedItems.length > 0 && (
                    <ul className="mt-6 space-y-1.5 text-sm text-cream/80">
                      {event.includedItems.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>
                  )}
                  {event.price && (
                    <p className="mt-6 font-serif text-xl text-gold">
                      {event.price}
                    </p>
                  )}
                  <div className="mt-8">
                    <Button
                      href={event.reservationLink || business.instagramUrl}
                      variant="ghost"
                      className="text-ivory"
                    >
                      Reservar esta experiência
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="label-eyebrow text-gold">Em breve</p>
                  <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                    Experiências que acontecem por tempo limitado.
                  </h2>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/85">
                    Jantares especiais, harmonizações e encontros criados para
                    surpreender em cada detalhe.
                  </p>
                  <div className="mt-8">
                    <Button href={business.instagramUrl} variant="ghost" className="text-ivory">
                      Ver agenda atual
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
