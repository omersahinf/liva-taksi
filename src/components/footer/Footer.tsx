import Link from "next/link";
import { SITE, REGIONS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-bg text-white/80 mt-20">
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center h-9 w-9 rounded-lg bg-accent text-bg font-display font-extrabold text-lg">L</span>
            <span className="font-display font-extrabold tracking-wide text-white text-lg">{SITE.brand}</span>
          </div>
          <p className="mt-4 text-sm max-w-md leading-relaxed">
            Mersin'in 7/24 güvenilir taksi hizmeti. Şehir içi, havalimanı transferi ve şehirler arası ulaşımda sabit fiyat, dakik servis.
          </p>
          <div className="mt-5 flex gap-3 text-sm">
            <a href={`tel:${SITE.phone}`} className="text-accent font-semibold hover:underline">{SITE.phoneDisplay}</a>
            <span aria-hidden>•</span>
            <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">{SITE.email}</a>
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider">Hizmetler</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Şehir içi taksi</Link></li>
            <li><Link href="/havalimani-transferi" className="hover:text-white">Havalimanı transferi</Link></li>
            <li><Link href="/sehirler-arasi" className="hover:text-white">Şehirler arası</Link></li>
            <li><Link href="/iletisim" className="hover:text-white">İletişim</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider">Hizmet Bölgeleri</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1 text-sm">
            {REGIONS.slice(0, 8).map((r) => (
              <li key={r} className="opacity-80">{r}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {SITE.name}. Tüm hakları saklıdır.</p>
          <div className="flex gap-5">
            <Link href="/gizlilik" className="hover:text-white">Gizlilik</Link>
            <Link href="/kullanim-kosullari" className="hover:text-white">Kullanım Koşulları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
