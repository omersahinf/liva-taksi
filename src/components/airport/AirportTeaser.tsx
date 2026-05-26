import Link from "next/link";
import { AIRPORT_PRICES } from "@/lib/site";
import { CallButton } from "@/components/ui/CallButton";

export function AirportTeaser() {
  return (
    <section className="section">
      <div className="container grid lg:grid-cols-[1fr_1.2fr] gap-10 items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-accent-strong font-display font-bold text-sm uppercase tracking-widest">Havalimanı Transferi</p>
          <h2 className="mt-2 font-display font-extrabold text-ink text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            Sabit fiyat. <br />Sürpriz yok.
          </h2>
          <p className="mt-5 text-muted leading-relaxed max-w-md">
            Çukurova ve Adana havalimanlarına gidiş-dönüş için günün her saati hazırız.
            Uçuşunuzu takip eder, gecikse bile bekleriz; rötarda ekstra ücret almayız.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <CallButton size="lg" />
            <Link href="/havalimani-transferi" className="inline-flex items-center justify-center gap-2 rounded-full bg-bg text-white px-7 py-4 font-display font-semibold hover:bg-[#152a4a] transition-colors">
              Rezervasyon yap
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-white shadow-soft overflow-hidden">
          <div className="grid grid-cols-[1fr_auto] gap-4 px-6 py-4 bg-[#F7F9FC] border-b border-line text-xs uppercase tracking-wider text-muted font-display font-bold">
            <span>Güzergah</span>
            <span>Sabit Fiyat</span>
          </div>
          <ul className="divide-y divide-line">
            {AIRPORT_PRICES.map((p) => (
              <li key={`${p.from}-${p.to}`} className="grid grid-cols-[1fr_auto] gap-4 px-6 py-4 items-center hover:bg-[#FBFCFE] transition-colors">
                <div>
                  <p className="font-display font-bold text-ink text-base">
                    {p.from} <span className="text-muted font-sans font-normal">→</span> {p.to}
                  </p>
                  <p className="text-xs text-muted mt-0.5">Tahmini süre: {p.duration}</p>
                </div>
                <span className="font-display font-extrabold text-ink text-lg">{p.price}</span>
              </li>
            ))}
          </ul>
          <div className="px-6 py-4 bg-[#F7F9FC] border-t border-line text-xs text-muted">
            Fiyatlar tek yön ve standart sedan içindir. VIP araç ve gece zammı için arayın.
          </div>
        </div>
      </div>
    </section>
  );
}
