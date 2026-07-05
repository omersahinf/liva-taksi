import Script from "next/script";
import { Hero } from "@/components/hero/Hero";
import { TrustStrip } from "@/components/trust/TrustStrip";
import { ServiceCards } from "@/components/services/ServiceCards";
import { FareCalculator } from "@/components/calculator/FareCalculator";
import { Capabilities } from "@/components/capabilities/Capabilities";
import { MersinMap } from "@/components/map/MersinMap";
import { DriversSection } from "@/components/drivers/DriversSection";
import { Reviews } from "@/components/reviews/Reviews";
import { Comparison } from "@/components/comparison/Comparison";
import { Faq } from "@/components/faq/Faq";
import { ContactCTA } from "@/components/contact/ContactCTA";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mersin'in 7/24 Güvenilir Taksisi",
  description:
    "Liva Taksi: Mersin'de şehir içi, havalimanı transferi ve şehirler arası ulaşımda 7/24 sabit fiyatlı, dakik taksi hizmeti. Hemen arayın.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />

      {/* Fare Calculator */}
      <section style={{
        background: "var(--surface)",
        paddingBlock: "clamp(3rem, 6vw, 6rem)",
      }}>
        <div className="container">
          <SectionIntro
            align="center"
            eyebrow="Fiyat Hesaplayıcı"
            title={<>Anında <span className="display-italic" style={{ color: "var(--gold-2)" }}>tahmini fiyat.</span></>}
            desc="Nereden-nereye seçin, anında tahmini ücreti görün. Net fiyat ve rezervasyon için bizi arayın."
          />
          <div style={{ marginTop: 48, maxWidth: 1080, marginInline: "auto" }}>
            <FareCalculator embedded />
          </div>
        </div>
      </section>

      <ServiceCards />
      <Capabilities />
      <MersinMap />
      <DriversSection />
      <Reviews />
      <Comparison />
      <Faq />
      <ContactCTA />

      <Script
        id="ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
    </>
  );
}
