import { ImageIcon } from "lucide-react";

type PlaceholderImageProps = {
  label: string;
  aspect?: string;
  className?: string;
};

/**
 * Elegant stand-in for a real photograph. Swap for a `next/image` <Image />
 * pointing at the restaurant's own photography — see /public/images/README.md.
 */
export default function PlaceholderImage({
  label,
  aspect = "aspect-[4/5]",
  className = "",
}: PlaceholderImageProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative ${aspect} w-full overflow-hidden rounded-sm bg-gradient-to-br from-olive-dark via-olive to-forest ${className}`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-gold/25 m-2 rounded-sm">
        <ImageIcon
          className="h-6 w-6 text-cream/60"
          strokeWidth={1.25}
          aria-hidden="true"
        />
        <span className="label-eyebrow text-cream/60 text-center px-6">
          {label}
        </span>
      </div>
    </div>
  );
}
