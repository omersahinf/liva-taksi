import { REGIONS, SITE } from "@/lib/site";

export function RegionList() {
  return (
    <section className="section bg-bg text-white">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 items-end">
          <div>
            <p className="text-accent font-display font-bold text-sm uppercase tracking-widest">Hizmet Bölgelerimiz</p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              {SITE.city}'in tamamına hizmet veriyoruz.
            </h2>
          </div>
          <p className="text-white/70 leading-relaxed text-base lg:text-lg">
            Yenişehir ve Mezitli'den Erdemli ve Silifke'ye, Tarsus'tan Anamur'a kadar
            tüm ilçelerde 7/24 ulaşım. Bulunduğunuz konumu aradığınızda paylaşın, en yakın aracımızı yönlendirelim.
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap gap-2.5">
          {REGIONS.map((r) => (
            <li
              key={r}
              className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-display font-semibold text-sm hover:bg-accent hover:text-bg hover:border-accent transition-colors cursor-default"
            >
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
