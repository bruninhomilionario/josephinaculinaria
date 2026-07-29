import { business, instagramPosts } from "@/config/site";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import InstagramIcon from "@/components/ui/InstagramIcon";

export default function InstagramGrid() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel className="justify-center">Nos acompanhe</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              Um pouco da Josephina todos os dias.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {instagramPosts.map((post, index) => (
            <Reveal key={post.label} delay={0.05 * index}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-sm"
                aria-label={`Ver publicação no Instagram: ${post.label}`}
              >
                <div className="transition-transform duration-500 ease-out group-hover:scale-105">
                  <PlaceholderImage label={post.label} aspect="aspect-square" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex justify-center">
            <Button href={business.instagramUrl} variant="ghost">
              <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              Seguir {business.instagramHandle}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
