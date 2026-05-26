import Link from "next/link";
import { SITE } from "@/lib/site";
import { CallButton } from "@/components/ui/CallButton";

export function StickyHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-bg/90 backdrop-blur border-b border-white/10">
      <div className="container flex items-center justify-between h-16 sm:h-20">
        <Link href="/" className="flex items-center gap-2 group" aria-label={SITE.name}>
          <span className="grid place-items-center h-9 w-9 rounded-lg bg-accent text-bg font-display font-extrabold text-lg shadow-glow">
            L
          </span>
          <span className="font-display font-extrabold tracking-wide text-white text-lg sm:text-xl">
            {SITE.brand}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
          <Link href="/" className="hover:text-white transition-colors">Anasayfa</Link>
          <Link href="/havalimani-transferi" className="hover:text-white transition-colors">Havalimanı</Link>
          <Link href="/sehirler-arasi" className="hover:text-white transition-colors">Şehirler Arası</Link>
          <Link href="/iletisim" className="hover:text-white transition-colors">İletişim</Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SITE.phone}`}
            className="hidden sm:inline-flex items-center gap-2 text-white/90 hover:text-accent transition-colors text-sm font-semibold"
            data-event="call_click_header"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 live-dot"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            {SITE.phoneDisplay}
          </a>
          <CallButton variant="primary" size="md" label="Ara" />
        </div>
      </div>
    </header>
  );
}
