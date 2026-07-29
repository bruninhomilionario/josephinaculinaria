import { MapPin, Phone } from "lucide-react";
import { business, openingHours, buildWhatsAppLink } from "@/config/site";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function Location() {
  const mapQuery = encodeURIComponent(business.address.full);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <section id="localizacao" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Localização</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              Venha viver a experiência Josephina.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-sm border border-charcoal/10">
              <iframe
                title="Mapa de localização da Josephina Culinaria"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-[360px] w-full grayscale-[15%] sm:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-5">
              <Button href={directionsUrl} variant="secondary">
                Como chegar
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-sm border border-charcoal/10 bg-cream p-8 sm:p-10">
              <h3 className="font-serif text-2xl text-charcoal">
                {business.name}
              </h3>

              <div className="mt-6 flex items-start gap-3 text-sm text-charcoal/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{business.address.full}</span>
              </div>

              <div className="mt-3 flex items-center gap-3 text-sm text-charcoal/80">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`tel:+${business.phoneE164}`} className="hover:text-olive-dark">
                  {business.phoneDisplay}
                </a>
              </div>

              <div className="mt-8 border-t border-charcoal/10 pt-6">
                <p className="label-eyebrow text-olive">Horários</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {openingHours.map((d) => (
                    <li key={d.day} className="flex justify-between gap-4">
                      <span className="text-charcoal/80">{d.day}</span>
                      <span
                        className={
                          d.closed ? "text-charcoal/40" : "font-medium text-charcoal"
                        }
                      >
                        {d.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-xs text-charcoal/50">
                Recomendamos realizar sua reserva com antecedência.
              </p>

              <div className="mt-7">
                <Button href={buildWhatsAppLink()} variant="primary" className="w-full">
                  Falar pelo WhatsApp
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
