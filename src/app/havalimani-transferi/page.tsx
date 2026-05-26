import Script from "next/script";
import { pageMetadata } from "@/lib/seo";
import { AIRPORT_PRICES, SITE } from "@/lib/site";
import { CallButton } from "@/components/ui/CallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BookingForm } from "@/components/airport/BookingForm";
import { Faq } from "@/components/faq/Faq";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Mersin Havalimanı Transfer · Sabit Fiyat",
  description:
    "Mersin'den Çukurova ve Adana havalimanlarına sabit fiyatlı, 7/24 transfer. Uçuş takibi ile dakik servis. Online rezervasyon veya hemen arayın.",
  path: "/havalimani-transferi",
});

export default function AirportPage() {
  return (
    <>
      <section className="hero-grid relative overflow-hidden text-white">
        <div className="container relative py-14 sm:py-20">
          <p className="text-accent font-display font-bold text-sm uppercase tracking-widest">Havalimanı Transferi</p>
          <h1 className="mt-3 font-display font-extrabold text-[clamp(2rem,5vw,4rem)] leading-tight tracking-tight max-w-3xl">
            Çukurova & Adana Havalimanlarına <span className="text-accent">sabit fiyat</span> transfer.
          </h1>
          <p className="mt-5 max-w-2xl text-white/75 text-lg leading-relaxed">
            Mersin'in her noktasından havalimanına. Uçuşunuzu takip eder, rötar olsa bile bekleriz.
            Sürpriz ücret yok, gece zammı net.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CallButton size="xl" showNumber />
            <WhatsAppButton size="xl" variant="outline" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid lg:grid-cols-[1.1fr_1fr] gap-10 items-start">
          <div>
            <h2 className="font-display font-extrabold text-ink text-3xl sm:text-4xl tracking-tight">Sabit fiyat listesi</h2>
            <p className="mt-3 text-muted max-w-md">
              Aşağıdaki fiyatlar standart sedan araç ve tek yön içindir. Gece 24:00–06:00 arası %20 ek ücret uygulanır.
            </p>

            <div className="mt-6 rounded-3xl border border-line bg-white shadow-soft overflow-hidden">
              <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-6 py-3 bg-[#F7F9FC] border-b border-line text-xs uppercase tracking-wider text-muted font-display font-bold">
                <span>Güzergah</span>
                <span>Süre</span>
                <span>Fiyat</span>
              </div>
              <ul className="divide-y divide-line">
                {AIRPORT_PRICES.map((p) => (
                  <li key={`${p.from}-${p.to}`} className="grid grid-cols-[1fr_auto_auto] gap-4 px-6 py-4 items-center">
                    <div>
                      <p className="font-display font-bold text-ink">
                        {p.from} <span className="text-muted font-sans font-normal">→</span> {p.to}
                      </p>
                    </div>
                    <span className="text-sm text-muted">{p.duration}</span>
                    <span className="font-display font-extrabold text-ink">{p.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-sm">
              {[
                "Uçuş takibi · rötarda bekleriz",
                "Sabit fiyat · ekstra yok",
                "Bebek koltuğu (ücretsiz, talep ile)",
                "Kart, nakit ve havale ile ödeme",
                "Sigortalı araç · tecrübeli şoför",
                "7/24 rezervasyon hattı",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-ink">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 mt-0.5 text-success shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-28">
            <h2 className="font-display font-extrabold text-ink text-2xl sm:text-3xl tracking-tight mb-4">
              Online rezervasyon
            </h2>
            <BookingForm />
            <p className="mt-4 text-center text-sm text-muted">
              ya da direkt arayın:{" "}
              <a href={`tel:${SITE.phone}`} className="text-accent-strong font-display font-bold hover:underline">{SITE.phoneDisplay}</a>
            </p>
          </div>
        </div>
      </section>

      <Faq />

      <Script
        id="ld-faq-airport"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
      <Script
        id="ld-bc-airport"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Anasayfa", url: SITE.url },
              { name: "Havalimanı Transferi", url: `${SITE.url}/havalimani-transferi` },
            ]),
          ),
        }}
      />
    </>
  );
}
