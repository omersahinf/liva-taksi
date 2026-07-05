import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/header/Header";
import { Footer } from "@/components/footer/Footer";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { RevealProvider } from "@/components/ui/RevealProvider";
import { SITE } from "@/lib/site";
import { localBusinessSchema } from "@/lib/schema";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Liva Taksi · Mersin'in Premium Taksi Hizmeti",
    template: "%s · Liva Taksi",
  },
  description:
    "Mersin'de 7/24 güvenilir taksi. Sabit fiyat havalimanı transferi, çok dilli şoför, Mercedes filosu. Hemen ara.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE.url,
    title: "Liva Taksi · Mersin Premium Taksi",
    description: "Mersin'de 7/24 güvenilir taksi. Sabit fiyat havalimanı transferi, çok dilli şoför, Mercedes filosu.",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
  },
  alternates: { canonical: SITE.url },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-bg text-cream font-sans antialiased">
        <RevealProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </RevealProvider>
        <FloatingActions />
        <Script
          id="ld-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
      </body>
    </html>
  );
}
