import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import {
  business,
  navigation,
  openingHours,
  buildWhatsAppLink,
} from "@/config/site";
import Button from "@/components/ui/Button";

export default function Footer() {
  const year = new Date().getFullYear();
  const activeHours = openingHours.filter((d) => !d.closed);

  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl text-ivory">
              Josephina <span className="italic font-light">Culinaria</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Culinária ítalo-brasileira, hospitalidade e momentos para serem
              lembrados.
            </p>
            <p className="mt-6 label-eyebrow text-gold/80">
              Josephina Culinaria — Lençóis Paulista, SP
            </p>
          </div>

          <div>
            <p className="label-eyebrow text-gold/80 mb-4">Navegação</p>
            <ul className="space-y-2.5 text-sm text-cream/80">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-eyebrow text-gold/80 mb-4">Contato</p>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold/70"
                  aria-hidden="true"
                />
                <span>{business.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                <a href={`tel:+${business.phoneE164}`} className="hover:text-ivory">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <InstagramIcon
                  className="h-4 w-4 shrink-0 text-gold/70"
                  aria-hidden="true"
                />
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  {business.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="label-eyebrow text-gold/80 mb-4">Horários</p>
            <ul className="space-y-2 text-sm text-cream/80">
              {activeHours.map((d) => (
                <li key={d.day} className="flex justify-between gap-4">
                  <span>{d.day}</span>
                  <span className="text-cream/60">{d.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button href={buildWhatsAppLink()} variant="ghost" className="text-ivory">
                Reservar pelo WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Josephina Culinaria. Todos os direitos reservados.
          </p>
          <p>Política de privacidade</p>
        </div>
      </div>
    </footer>
  );
}
