import Script from "next/script";
import { Hero } from "@/components/hero/Hero";
import { TrustBand } from "@/components/trust/TrustBand";
import { ServiceCards } from "@/components/services/ServiceCards";
import { RegionList } from "@/components/regions/RegionList";
import { AirportTeaser } from "@/components/airport/AirportTeaser";
import { HowItWorks } from "@/components/how/HowItWorks";
import { Testimonials } from "@/components/testimonials/Testimonials";
import { Faq } from "@/components/faq/Faq";
import { ContactCTA } from "@/components/contact/ContactCTA";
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
      <TrustBand />
      <ServiceCards />
      <RegionList />
      <AirportTeaser />
      <HowItWorks />
      <Testimonials />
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
