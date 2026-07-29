import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-forest text-cream text-center text-xs sm:text-sm py-2.5 px-4">
      <p>
        Reservas disponíveis de quinta a domingo.{" "}
        <Link
          href="#localizacao"
          className="underline underline-offset-4 decoration-gold/60 hover:decoration-gold"
        >
          Consultar horários
        </Link>
      </p>
    </div>
  );
}
