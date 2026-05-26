import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import { StickyHeader } from "@/components/header/StickyHeader";
import { Footer } from "@/components/footer/Footer";
import { FloatingCallBar } from "@/components/ui/FloatingCallBar";
import { SITE } from "@/lib/site";
import { localBusinessSchema } from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · Mersin'in 7/24 Güvenilir Taksisi`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Mersin'de 7/24 hizmet veren Liva Taksi. Şehir içi, havalimanı transferi ve şehirler arası ulaşım. Sabit fiyat, dakik servis. Hemen arayın.",
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  generator: "Next.js",
  keywords: [
    "Mersin taksi",
    "Liva Taksi",
    "Mersin havalimanı transfer",
    "Adana havalimanı taksi",
    "Mersin şehirler arası taksi",
    "7/24 taksi Mersin",
    "Mezitli taksi",
    "Erdemli taksi",
    "Tarsus taksi",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col pb-20 md:pb-0">
        <StickyHeader />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCallBar />
        <Script
          id="ld-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
      </body>
    </html>
  );
}
