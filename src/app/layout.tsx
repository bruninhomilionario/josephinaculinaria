import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { business } from "@/config/site";
import Header from "@/components/layout/Header";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import StickyReserveButton from "@/components/layout/StickyReserveButton";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// TODO: atualizar para o domínio definitivo assim que o site for publicado.
const siteUrl = "https://www.josephinaculinaria.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Josephina Culinaria | Restaurante Ítalo-Brasileiro em Lençóis Paulista",
    template: "%s | Josephina Culinaria",
  },
  description:
    "Descubra a Josephina Culinaria, restaurante ítalo-brasileiro com ambiente reservado e intimista em Lençóis Paulista. Consulte os horários e faça sua reserva.",
  keywords: [
    "Restaurante em Lençóis Paulista",
    "Restaurante italiano Lençóis Paulista",
    "Culinária ítalo-brasileira",
    "Jantar em Lençóis Paulista",
    "Restaurante intimista",
    "Pizza artesanal Lençóis Paulista",
    "Almoço de domingo Lençóis Paulista",
    "Josephina Culinaria",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: business.name,
    title: "Josephina Culinaria | Restaurante Ítalo-Brasileiro em Lençóis Paulista",
    description: business.shortDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Josephina Culinaria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Josephina Culinaria | Restaurante Ítalo-Brasileiro em Lençóis Paulista",
    description: business.shortDescription,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: business.name,
  description: business.shortDescription,
  servesCuisine: ["Italiana", "Brasileira"],
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.zip,
    addressCountry: "BR",
  },
  telephone: `+${business.phoneE164}`,
  priceRange: business.averageTicket,
  url: siteUrl,
  sameAs: [business.instagramUrl],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "19:00", closes: "22:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "19:00", closes: "22:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "19:00", closes: "22:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:00", closes: "15:00" },
  ],
  ...(business.googleRating.confirmed
    ? {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: business.googleRating.value,
          bestRating: business.googleRating.outOf,
          reviewCount: business.googleRating.reviewCount,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-charcoal">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <AnnouncementBar />
        <Header />
        <main className="flex-1 pb-14 lg:pb-0">{children}</main>
        <Footer />
        <StickyReserveButton />
      </body>
    </html>
  );
}
