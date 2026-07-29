"use client";

import Link from "next/link";
import { navigation } from "@/config/site";
import Button from "@/components/ui/Button";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <div
      className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="absolute inset-0 bg-forest/95 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        className={`absolute inset-x-0 top-0 flex flex-col gap-1 px-6 pt-24 pb-10 transition-transform duration-500 ${
          open ? "translate-y-0" : "-translate-y-4"
        }`}
        aria-label="Menu principal"
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="border-b border-cream/10 py-4 font-serif text-2xl text-ivory"
          >
            {item.label}
          </Link>
        ))}
        <div className="mt-6">
          <Button href="#reserva" variant="primary" className="w-full" >
            Reservar uma mesa
          </Button>
        </div>
      </nav>
    </div>
  );
}
