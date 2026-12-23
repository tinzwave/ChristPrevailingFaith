import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { church, services } from "@/lib/church";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const description =
  "Christ Prevailing Faith Church (A.K.A Rulers International Chapel), Home of Riches & Royalty, Warri, Delta State. Led by Apostle Afokeoghene Anthony Edwards. Sunday Signs & Wonders 8 AM, Wednesday Holy Communion 5 PM, Friday Anointing Prayer & Deliverance 9 AM.";

export const metadata: Metadata = {
  title: {
    default: `${church.name} · ${church.aka} · Warri`,
    template: `%s · ${church.name}`,
  },
  description,
  keywords: [
    "church in Warri",
    "Christ Prevailing Faith Church",
    "Rulers International Chapel",
    "Deco Road Warri church",
    "deliverance service Warri",
    "Apostle Afokeoghene Anthony Edwards",
    "Delta State church",
  ],
  openGraph: {
    title: `${church.name}: ${church.motto}`,
    description: church.tagline,
    type: "website",
    locale: "en_NG",
    siteName: church.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${church.name}: ${church.motto}`,
    description: church.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b12",
};

const dayCode = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.name,
  alternateName: church.aka,
  slogan: church.tagline,
  telephone: church.phoneIntl,
  address: {
    "@type": "PostalAddress",
    streetAddress: church.address.street,
    addressLocality: church.address.city,
    addressRegion: church.address.state,
    addressCountry: "NG",
  },
  founder: { "@type": "Person", name: church.apostle },
  openingHoursSpecification: services.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${dayCode[s.weekday]}`,
    opens: `${String(s.hour).padStart(2, "0")}:${String(s.minute).padStart(2, "0")}`,
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Reveal />
        <Header />
        <main id="top">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
