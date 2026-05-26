const steps = [
  {
    n: "01",
    title: "Bizi arayın",
    desc: "Telefon veya WhatsApp ile bize ulaşın. Saniyeler içinde cevap alın.",
  },
  {
    n: "02",
    title: "Konumunuzu paylaşın",
    desc: "Nereden alalım, nereye götürelim? Bilgileri verin, fiyatı net söyleyelim.",
  },
  {
    n: "03",
    title: "Taksi kapınızda",
    desc: "En yakın aracımız ortalama 5-10 dakikada yanınızda. Konforlu yola çıkın.",
  },
];

export function HowItWorks() {
  return (
    <section className="section bg-[#FAFBFC]">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-accent-strong font-display font-bold text-sm uppercase tracking-widest">Nasıl Çalışır</p>
          <h2 className="mt-2 font-display font-extrabold text-ink text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            3 adımda taksiniz hazır.
          </h2>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.n} className="relative rounded-3xl bg-white border border-line p-7 shadow-soft">
              <span className="font-display font-extrabold text-7xl text-accent/30 leading-none block">{s.n}</span>
              <h3 className="mt-3 font-display font-bold text-ink text-xl">{s.title}</h3>
              <p className="mt-2 text-muted leading-relaxed text-[15px]">{s.desc}</p>
              {i < steps.length - 1 && (
                <span className="hidden md:block absolute top-1/2 -right-3 h-px w-6 bg-line" aria-hidden />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
