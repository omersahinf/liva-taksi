import { CallButton } from "@/components/ui/CallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden text-white">
      <div className="container relative grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center py-16 sm:py-24 lg:py-32">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs sm:text-sm text-white/80 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-75 live-dot" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            Şu anda hizmet veriyoruz · 7 gün 24 saat
          </div>

          <h1 className="mt-5 font-display font-extrabold leading-[1.05] tracking-tight text-white text-[clamp(2.4rem,6vw,4.75rem)]">
            Mersin'in <br className="hidden sm:block" />
            <span className="relative inline-block">
              <span className="relative z-10">Güvenilir</span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-accent/80 z-0 -rotate-1" aria-hidden />
            </span>{" "}
            Taksisi.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
            Şehir içi, havalimanı transferi ve şehirler arası ulaşımda dakik servis,
            sabit fiyat ve güleryüzlü hizmet. Aradığınız anda kapınızdayız.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CallButton size="xl" label="HEMEN ARA" showNumber />
            <WhatsAppButton size="xl" variant="outline" />
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 max-w-md">
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/50">Ulaşım</dt>
              <dd className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white">5-10<span className="text-accent text-base align-top ml-0.5">dk</span></dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/50">Hizmet</dt>
              <dd className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white">7/24</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/50">Tecrübe</dt>
              <dd className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white">{new Date().getFullYear() - SITE.founded}<span className="text-accent text-base align-top ml-0.5">yıl</span></dd>
            </div>
          </dl>
        </div>

        {/* Right: Asymmetric visual */}
        <div className="relative hidden lg:block">
          <div className="absolute -top-6 -right-6 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="relative rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur p-7 shadow-lift">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-xs uppercase tracking-wider">Aktif sürüş</p>
                <p className="font-display font-bold text-white text-xl mt-1">Mersin Merkez</p>
              </div>
              <span className="grid place-items-center h-12 w-12 rounded-2xl bg-accent text-bg shadow-glow">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
                  <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h.5a1.5 1.5 0 0 1 1.5 1.5V18a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5.5A1.5 1.5 0 0 1 4.5 11H5zm2.1-.5h9.8l-1-3.1a.5.5 0 0 0-.5-.4H8.6a.5.5 0 0 0-.5.4L7.1 10.5zM7 14.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                </svg>
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {[
                { label: "Yenişehir → Çukurova Havalimanı", time: "55 dk", price: "2.250 ₺" },
                { label: "Mezitli → Adana", time: "1 sa 15 dk", price: "1.650 ₺" },
                { label: "Erdemli → Mersin Merkez", time: "30 dk", price: "Taksimetre" },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3">
                  <div>
                    <p className="text-white text-sm font-semibold">{r.label}</p>
                    <p className="text-white/50 text-xs mt-0.5">{r.time}</p>
                  </div>
                  <span className="text-accent font-display font-bold text-sm">{r.price}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-accent to-accent-strong p-5 text-bg">
              <p className="font-display font-bold text-lg leading-tight">Havalimanı transferinde<br />sabit fiyat garantisi</p>
              <p className="text-bg/70 text-sm mt-1">Online rezervasyon yapın, taksi sizi bekliyor olsun.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
