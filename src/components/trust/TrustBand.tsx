const items = [
  {
    title: "7/24 Hizmet",
    desc: "Gece-gündüz fark etmez, telefonunuza dakikalar içinde cevap.",
    icon: (
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7z" />
    ),
  },
  {
    title: "Sabit Fiyat",
    desc: "Havalimanı ve şehirler arası yolculuklarda sürpriz yok.",
    icon: (
      <path d="M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    ),
  },
  {
    title: "Resmi Taksi",
    desc: "Plaka kayıtlı, sigortalı araç ve deneyimli şoför.",
    icon: (
      <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
    ),
  },
  {
    title: "Kart & Nakit",
    desc: "Tüm ödeme yöntemleri kabul edilir, makbuz verilir.",
    icon: <path d="M3 7h18v10H3zM3 11h18M7 15h4" />,
  },
];

export function TrustBand() {
  return (
    <section className="border-y border-line bg-[#FAFBFC]">
      <div className="container py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it) => (
          <div key={it.title} className="flex items-start gap-4">
            <span className="shrink-0 grid place-items-center h-11 w-11 rounded-xl bg-bg text-accent">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {it.icon}
              </svg>
            </span>
            <div>
              <h3 className="font-display font-bold text-ink text-base">{it.title}</h3>
              <p className="text-sm text-muted mt-1 leading-relaxed">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
