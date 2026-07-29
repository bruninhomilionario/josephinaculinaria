import Link from "next/link";

export default function StickyReserveButton() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <Link
        href="#reserva"
        className="flex min-h-[52px] w-full items-center justify-center bg-olive-dark text-sm font-semibold tracking-wide text-ivory shadow-[0_-4px_16px_rgba(0,0,0,0.15)]"
      >
        Reservar uma mesa
      </Link>
    </div>
  );
}
