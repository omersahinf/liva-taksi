import Link from "next/link";

export function ServiceCards() {
  return (
    <section className="section">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-accent-strong font-display font-bold text-sm uppercase tracking-widest">Hizmetlerimiz</p>
          <h2 className="mt-2 font-display font-extrabold text-ink text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Mersin'de nereye gitmek isterseniz, yanınızdayız.
          </h2>
        </div>

        {/* Bento layout: airport is the hero card */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:auto-rows-[280px]">
          {/* Airport — large */}
          <Link
            href="/havalimani-transferi"
            className="group relative lg:col-span-2 lg:row-span-2 rounded-3xl bg-bg text-white p-8 sm:p-10 overflow-hidden hover:shadow-lift transition-shadow"
          >
            <div className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-accent/25 blur-3xl group-hover:bg-accent/35 transition-colors" aria-hidden />
            <div className="relative flex flex-col h-full">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-accent">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
                </svg>
                En çok talep gören
              </div>
              <h3 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Havalimanı Transferi
              </h3>
              <p className="mt-3 text-white/70 max-w-md">
                Çukurova ve Adana havalimanlarına sabit fiyat. Uçuşunuzu takip eder, gecikme olsa bile sizi bekleriz.
              </p>
              <div className="mt-auto flex items-center justify-between pt-8">
                <span className="text-accent font-display font-bold inline-flex items-center gap-2">
                  Fiyatları görüntüle
                  <svg viewBox="0 0 24 24" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                <span className="rounded-full bg-accent text-bg px-4 py-2 font-display font-bold text-sm">Sabit fiyat</span>
              </div>
            </div>
          </Link>

          {/* City */}
          <div className="rounded-3xl bg-[#F4F6FA] p-7 flex flex-col">
            <span className="grid place-items-center h-12 w-12 rounded-2xl bg-bg text-accent">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h6" />
              </svg>
            </span>
            <h3 className="mt-4 font-display font-bold text-ink text-xl">Şehir İçi Taksi</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Mersin'in tüm ilçelerine taksimetre ile dakik servis.
            </p>
            <span className="mt-auto text-accent-strong font-display font-bold text-sm">7/24 Hizmet →</span>
          </div>

          {/* Intercity */}
          <Link href="/sehirler-arasi" className="rounded-3xl bg-[#F4F6FA] p-7 flex flex-col hover:bg-[#EDF1F7] transition-colors">
            <span className="grid place-items-center h-12 w-12 rounded-2xl bg-bg text-accent">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </span>
            <h3 className="mt-4 font-display font-bold text-ink text-xl">Şehirler Arası</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Adana, Antalya, Konya ve daha fazlasına konforlu yolculuk.
            </p>
            <span className="mt-auto text-accent-strong font-display font-bold text-sm">Detaylar →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
