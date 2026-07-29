"use client";

import { useState, type FormEvent } from "react";
import { ImageIcon } from "lucide-react";
import { business } from "@/config/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function ReservationCTA() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("");
  const [name, setName] = useState("");
  const [occasion, setOccasion] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const lines = ["Olá! Gostaria de reservar uma mesa na Josephina Culinaria."];
    if (name) lines.push(`Nome: ${name}`);
    if (date) lines.push(`Data: ${date}`);
    if (time) lines.push(`Horário: ${time}`);
    if (guests) lines.push(`Número de pessoas: ${guests}`);
    if (occasion) lines.push(`Ocasião especial: ${occasion}`);

    const url = `https://wa.me/${business.phoneE164}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClasses =
    "w-full min-h-[44px] rounded-sm border border-cream/25 bg-transparent px-4 py-2.5 text-sm text-ivory placeholder:text-cream/40 focus:border-gold";

  return (
    <section id="reserva" className="relative overflow-hidden bg-forest py-24 sm:py-32">
      {/* Substituir por foto real: mesa preparada à noite. */}
      <div
        role="img"
        aria-label="Mesa preparada para o jantar na Josephina Culinaria"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
      >
        <ImageIcon className="h-40 w-40 text-ivory" strokeWidth={0.75} />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl lg:text-5xl">
              Sua próxima memória pode começar à mesa.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-cream/80">
              Escolha o melhor dia, fale com nossa equipe e prepare-se para
              viver a experiência Josephina.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href={`https://wa.me/${business.phoneE164}`} variant="primary" className="bg-gold border-gold text-charcoal hover:bg-gold/90 hover:border-gold/90">
                Reservar pelo WhatsApp
              </Button>
              <Button href="#localizacao" variant="ghost" className="text-ivory">
                Ver localização
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="rounded-sm border border-cream/15 bg-charcoal/30 p-7 backdrop-blur-sm sm:p-9"
          >
            <p className="label-eyebrow text-gold">Reserva rápida</p>
            <p className="mt-2 text-sm text-cream/70">
              Preencha o que preferir — enviaremos direto para o nosso
              WhatsApp.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="res-name" className="mb-1.5 block text-xs text-cream/70">
                  Nome
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClasses}
                  placeholder="Seu nome"
                  autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="res-date" className="mb-1.5 block text-xs text-cream/70">
                  Data
                </label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="res-time" className="mb-1.5 block text-xs text-cream/70">
                  Horário preferido
                </label>
                <input
                  id="res-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="res-guests" className="mb-1.5 block text-xs text-cream/70">
                  Número de pessoas
                </label>
                <input
                  id="res-guests"
                  type="number"
                  min={1}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className={inputClasses}
                  placeholder="2"
                />
              </div>

              <div>
                <label htmlFor="res-occasion" className="mb-1.5 block text-xs text-cream/70">
                  Ocasião especial
                </label>
                <input
                  id="res-occasion"
                  type="text"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className={inputClasses}
                  placeholder="Aniversário, jantar a dois..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-charcoal transition-colors duration-300 hover:bg-gold/90"
            >
              Enviar pelo WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
