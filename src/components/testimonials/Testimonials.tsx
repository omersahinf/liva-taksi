const items = [
  {
    text: "Sabah 4'te havalimanına gitmem gerekti, dakikası dakikasına kapımdaydılar. Şoför çok kibar, araç çok temizdi. Artık her seferinde Liva Taksi.",
    name: "Burak Y.",
    role: "Yenişehir",
  },
  {
    text: "Adana havalimanı transferinde sabit fiyat verdiler, sürpriz çıkmadı. Uçağım 1 saat rötar yaptı, hiç şikayet etmeden beklediler. Tavsiye ederim.",
    name: "Ayşe K.",
    role: "Mezitli",
  },
  {
    text: "Mersin–Antalya yolculuğunu çok rahat geçirdik. Şoför profesyonel, araç konforluydu. Aile olarak güvenle tercih ediyoruz.",
    name: "Mehmet T.",
    role: "Erdemli",
  },
];

export function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-accent-strong font-display font-bold text-sm uppercase tracking-widest">Müşterilerimiz</p>
          <h2 className="mt-2 font-display font-extrabold text-ink text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Mersinlilerin tercihi.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.name} className="rounded-3xl bg-white border border-line p-7 shadow-soft flex flex-col">
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent" fill="currentColor" aria-hidden>
                <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V7zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7z" />
              </svg>
              <blockquote className="mt-4 text-ink leading-relaxed">{t.text}</blockquote>
              <figcaption className="mt-6 pt-5 border-t border-line">
                <p className="font-display font-bold text-ink">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
