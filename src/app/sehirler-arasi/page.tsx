import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import { INTERCITY_PRICES, SITE } from "@/lib/site";
import { CallButton } from "@/components/ui/CallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ContactCTA } from "@/components/contact/ContactCTA";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Mersin Şehirler Arası Taksi · Sabit Fiyat",
  description:
    "Mersin'den Adana, Tarsus, Antalya, Konya ve tüm Türkiye'ye konforlu şehirler arası taksi. Sabit fiyat, 7/24 hizmet, deneyimli şoförler.",
  path: "/sehirler-arasi",
});

export default function IntercityPage() {
  return (
    <>
      <section className="hero-grid relative overflow-hidden text-white">
        <div className="container relative py-14 sm:py-20">
          <p className="text-accent font-display font-bold text-sm uppercase tracking-widest">Şehirler Arası</p>
          <h1 className="mt-3 font-display font-extrabold text-[clamp(2rem,5vw,4rem)] leading-tight tracking-tight max-w-3xl">
            Mersin'den Türkiye'nin her noktasına <span className="text-accent">konforlu</span> yolculuk.
          </h1>
          <p className="mt-5 max-w-2xl text-white/75 text-lg leading-relaxed">
            Şehirler arası uzun yol için klimalı, bakımlı araç ve deneyimli şoför.
            Sabit fiyat, dakik kalkış, mola seçenekleri.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CallButton size="xl" showNumber />
            <WhatsAppButton size="xl" variant="outline" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="font-display font-extrabold text-ink text-3xl sm:text-4xl tracking-tight max-w-2xl">
            Popüler güzergahlar ve sabit fiyatlar
          </h2>
          <p className="mt-3 text-muted max-w-md">
            Listede olmayan güzergahlar için arayın, dakika içinde net fiyat verelim.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INTERCITY_PRICES.map((r) => (
              <div key={r.route} className="rounded-2xl border border-line bg-white p-6 shadow-soft hover:shadow-lift hover:-translate-y-0.5 transition-all">
                <p className="font-display font-bold text-ink text-lg">{r.route}</p>
                <div className="mt-4 flex items-end justify-between">
                  <span className="text-xs text-muted">Tahmini süre · {r.duration}</span>
                  <span className="font-display font-extrabold text-ink text-xl">{r.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#FAFBFC] border border-line p-8 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <h3 className="font-display font-bold text-ink text-2xl">Aradığınız güzergah yok mu?</h3>
              <p className="mt-2 text-muted">Listede olmayan tüm güzergahlar için arayın; size özel net fiyat verelim.</p>
            </div>
            <div className="flex gap-3">
              <CallButton size="lg" />
              <WhatsAppButton size="lg" variant="outline" label="Yaz" />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />

      <Script
        id="ld-bc-intercity"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Anasayfa", url: SITE.url },
              { name: "Şehirler Arası", url: `${SITE.url}/sehirler-arasi` },
            ]),
          ),
        }}
      />
    </>
  );
}
