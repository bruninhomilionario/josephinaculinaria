"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryImages } from "@/config/site";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length
      ),
    []
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length)),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, showPrev, showNext]);

  return (
    <section id="galeria" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Galeria</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              Sabores, encontros e memórias.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {galleryImages.map((image, index) => (
            <Reveal key={image.label} delay={0.04 * index} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group block w-full overflow-hidden rounded-sm text-left"
                aria-label={`Ampliar imagem: ${image.label}`}
              >
                <div className="transition-transform duration-500 ease-out group-hover:scale-105">
                  <PlaceholderImage
                    label={image.label}
                    aspect={image.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da galeria"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fechar galeria"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center text-ivory"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Imagem anterior"
            className="absolute left-2 flex h-12 w-12 items-center justify-center text-ivory sm:left-6"
          >
            <ChevronLeft className="h-7 w-7" aria-hidden="true" />
          </button>

          <div className="w-full max-w-lg">
            <PlaceholderImage
              label={galleryImages[activeIndex].label}
              aspect={
                galleryImages[activeIndex].orientation === "portrait"
                  ? "aspect-[3/4]"
                  : "aspect-[4/3]"
              }
            />
            <p className="mt-4 text-center text-sm text-cream/70">
              {galleryImages[activeIndex].label}
            </p>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Próxima imagem"
            className="absolute right-2 flex h-12 w-12 items-center justify-center text-ivory sm:right-6"
          >
            <ChevronRight className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
