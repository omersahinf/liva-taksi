import { FAQS } from "@/lib/site";

export function Faq() {
  return (
    <section className="section bg-[#FAFBFC]">
      <div className="container grid lg:grid-cols-[1fr_2fr] gap-10">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="text-accent-strong font-display font-bold text-sm uppercase tracking-widest">Sıkça Sorulanlar</p>
          <h2 className="mt-2 font-display font-extrabold text-ink text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            Aklınızdaki tüm soruların cevabı.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Cevabını bulamadığınız bir sorunuz mu var? Direkt arayın, anında yanıt alın.
          </p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {FAQS.map((f) => (
            <li key={f.q}>
              <details className="group py-5">
                <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                  <span className="font-display font-bold text-ink text-lg leading-snug">{f.q}</span>
                  <span className="shrink-0 grid place-items-center h-8 w-8 rounded-full border border-line text-ink group-open:bg-accent group-open:border-accent group-open:rotate-45 transition-all">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 pr-12 text-muted leading-relaxed">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
