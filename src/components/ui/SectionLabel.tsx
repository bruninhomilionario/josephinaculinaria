type SectionLabelProps = {
  children: string;
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionLabel({
  children,
  tone = "dark",
  className = "",
}: SectionLabelProps) {
  return (
    <span
      className={`label-eyebrow inline-flex items-center gap-3 ${
        tone === "dark" ? "text-olive" : "text-gold"
      } ${className}`}
    >
      <span
        className={`h-px w-8 ${tone === "dark" ? "bg-gold" : "bg-gold"}`}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}
