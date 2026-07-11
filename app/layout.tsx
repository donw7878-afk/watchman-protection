import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import { SITE, FAQS, SERVICES } from "@/lib/data";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Nationwide Security Services & Consulting | Watchman Protection",
  description:
    "Watchman Protection delivers executive protection, event security, estate security, and armed & unarmed security services in all 50 states through our vetted network of licensed, insured & bonded partners. Headquartered in Beverly Hills, CA. Get a free quote — 24/7 response.",
  keywords: [
    "security services",
    "executive protection",
    "security consulting",
    "nationwide security company",
    "armed security",
    "event security",
    "estate security",
    "bodyguard services",
    "Beverly Hills security",
    "Los Angeles security",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: "/assets/logo.png",
    apple: "/assets/logo.png",
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "Nationwide Security Services & Consulting | Watchman Protection",
    description:
      "One trusted partner for security services in all 50 states. Executive protection, event security, estate security and more — licensed, insured & bonded partners vetted to our standard.",
    images: [
      {
        url: "/assets/hero.png",
        width: 1920,
        height: 1080,
        alt: "Watchman Protection — nationwide security services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nationwide Security Services & Consulting | Watchman Protection",
    description:
      "One trusted partner for security services in all 50 states. Executive protection, event security, estate security and more.",
    images: ["/assets/hero.png"],
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/assets/logo.png`,
  image: `${SITE.url}/assets/hero.png`,
  description:
    "Nationwide security consulting firm delivering executive protection, event security, estate security, and armed & unarmed security services in all 50 states through a vetted network of licensed, insured & bonded partners.",
  telephone: SITE.phoneIntl,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.zip,
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
  openingHours: "Mo-Su 00:00-24:00",
  priceRange: "$$",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Security Services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.description },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
