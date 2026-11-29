import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import MotionProvider from "@/components/common/MotionProvider";
import { siteConfig } from "@/config/site";
import { content } from "@/data/content";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const SEO_TITLE = "Room Production – Konveksi & Garment Bali | Seragam, Brand, Makloon";
const SEO_DESCRIPTION =
  "Konveksi di Denpasar, Bali: produksi seragam hotel, villa, restoran & perusahaan, makloon, hingga brand apparel sendiri. Gratis desain, konsultasi via WhatsApp.";

export const metadata: Metadata = {
  icons: {
    icon: "icon.svg",
  },
  title: {
    default: SEO_TITLE,
    template: "%s | Room Production",
  },
  description: SEO_DESCRIPTION,
  authors: [{ name: siteConfig.brandName }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  metadataBase: new URL(siteConfig.domain),
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/",
      "en-US": "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    siteName: siteConfig.brandName,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Room Production – Konveksi & Garment Bali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const faqKeys = ["1", "2", "3", "4"] as const;

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "name": siteConfig.brandName,
      "image": `${siteConfig.domain}/og-image.jpg`,
      "@id": `${siteConfig.domain}/#organization`,
      "url": siteConfig.domain,
      "telephone": `+${siteConfig.whatsappNumber}`,
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": siteConfig.address.street,
        "addressLocality": siteConfig.address.city,
        "addressRegion": siteConfig.address.region,
        "postalCode": siteConfig.address.postalCode,
        "addressCountry": siteConfig.address.country,
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -8.6791,
        "longitude": 115.2281,
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        "opens": siteConfig.openingHours.opens24h,
        "closes": siteConfig.openingHours.closes24h,
      },
      "sameAs": [siteConfig.instagramUrl],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteConfig.domain}/#faq`,
      "mainEntity": faqKeys
        .filter((k) => Boolean(content.id[`faq.${k}.a`]?.trim()))
        .map((k) => ({
          "@type": "Question",
          "name": content.id[`faq.${k}.q`],
          "acceptedAnswer": {
            "@type": "Answer",
            "text": content.id[`faq.${k}.a`],
          },
        })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${outfit.variable} ${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#FAF9F5] text-[#111C2B] selection:bg-[#111C2B] selection:text-[#FAF9F5]"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
