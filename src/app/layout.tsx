import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { OrganizationJsonLd } from "@/components/JsonLd";
import { COMPANY } from "@/data/elisand";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://elisandgroup.com";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${COMPANY.brand} | Construction, Real Estate, Blocks & Boreholes in Cape Coast, Ghana`,
    template: `%s | ${COMPANY.brand}`,
  },
  description:
    "Ghanaian-owned construction, architectural design, cured sandcrete blocks, verified land & real estate, borehole drilling, landscaping, and equipment hire in Cape Coast, Central Region. Operating since 2010.",
  keywords: [
    "construction company in Cape Coast Ghana",
    "Elisand Real Estate Co. Ltd.",
    "Elisand Group of Companies",
    "building in Ghana from abroad diaspora",
    "land for sale in Cape Coast",
    "sandcrete blocks Cape Coast",
    "borehole drilling Cape Coast Central Region",
    "architectural design Ghana",
    "concrete mixer hire Cape Coast",
    "staged building contractor Ghana",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: BASE_URL,
    siteName: COMPANY.brand,
    title: `${COMPANY.brand} | Plan Around the Money. Finish the Building.`,
    description:
      "One accountable firm in Cape Coast, Ghana for construction, architectural design, cured blocks, verified land, boreholes, landscaping, and equipment hire.",
    images: [
      {
        url: "/images/hero-home.jpg",
        width: 1200,
        height: 800,
        alt: "Completed modern family home in Cape Coast built by Elisand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.brand} | Construction & Real Estate in Cape Coast, Ghana`,
    description:
      "Trusted Ghanaian construction, design, verified land, blocks, boreholes & diaspora building desk since 2010.",
    images: ["/images/hero-home.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 pb-16 lg:pb-0">
        <OrganizationJsonLd />
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileBottomBar />
      </body>
    </html>
  );
}
