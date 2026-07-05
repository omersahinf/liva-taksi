"use client";

import Link from "next/link";
import { SITE } from "@/lib/site";
import { LOCATIONS } from "@/lib/locations";
import { Brand } from "@/components/ui/Brand";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--bg)", color: "rgba(245,241,232,0.6)", borderTop: "1px solid var(--line)" }}>
      <div className="container r-4-2" style={{
        paddingTop: "var(--space-section)",
        paddingBottom: 48,
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
        gap: 48,
      }}>
        {/* Brand block */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Brand size={40} />
            <div>
              <div className="display" style={{ color: "var(--cream)", fontSize: 24, letterSpacing: "0.02em" }}>
                LIVA<span style={{ color: "var(--gold)" }}>·</span>TAKSİ
              </div>
              <div style={{ fontSize: 9, letterSpacing: "0.32em", color: "rgba(245,241,232,0.5)", marginTop: 4, textTransform: "uppercase" }}>
                Mersin · Est. {SITE.founded}
              </div>
            </div>
          </div>
          <p style={{ marginTop: 20, fontSize: 14, lineHeight: 1.7, maxWidth: 360 }}>
            Mersin&apos;in premium taksi hizmeti. Sabit fiyat, çok dilli şoför, Mercedes filosu,
            7/24 aktif operasyon. Tek aramayla kapınızda.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <a href={`tel:${SITE.phone}`} className="btn btn-gold btn-sm" aria-label="Ara">
              <Icon name="phone" size={14} /> {SITE.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--success)", textDecoration: "none", fontSize: 13, fontWeight: 600 }}
            >
              <Icon name="whatsapp" size={14} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Hizmetler */}
        <div>
          <h3 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", margin: "0 0 20px" }}>
            Hizmetler
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12, fontSize: 14 }}>
            {[
              { href: "/havalimani-transferi", label: "Havalimanı transferi" },
              { href: "/sehirler-arasi",        label: "Şehirler arası"       },
              { href: "/",                      label: "Şehir içi taksi"      },
              { href: "/",                      label: "VIP & kurumsal"        },
              { href: "/sofor-kadromuz",        label: "Şoför kadromuz"        },
            ].map(link => (
              <li key={link.href + link.label}>
                <Link
                  href={link.href}
                  style={{ color: "rgba(245,241,232,0.7)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(245,241,232,0.7)"; }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bölgeler */}
        <div>
          <h3 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", margin: "0 0 20px" }}>
            Bölgeler
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12, fontSize: 14, gridTemplateColumns: "1fr 1fr" }}>
            {LOCATIONS.filter(l => l.type === "district").slice(0, 12).map(d => (
              <li key={d.id} style={{ opacity: 0.7 }}>{d.name.replace(" (Merkez)", "")}</li>
            ))}
          </ul>
        </div>

        {/* İletişim */}
        <div>
          <h3 style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", margin: "0 0 20px" }}>
            İletişim
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 14, fontSize: 14 }}>
            <li>
              <a href={`tel:${SITE.phone}`} style={{ color: "var(--cream)", textDecoration: "none", fontWeight: 600 }}>
                {SITE.phoneDisplay}
              </a>
              <div style={{ fontSize: 11, opacity: 0.5, marginTop: 2 }}>7/24 operasyon</div>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} style={{ color: "rgba(245,241,232,0.7)", textDecoration: "none" }}>
                {SITE.email}
              </a>
            </li>
            <li>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <Icon name="map-pin" size={14} />
                <div>
                  <div>Yenişehir, Mersin</div>
                  <div style={{ fontSize: 11, opacity: 0.5, marginTop: 2 }}>Merkez ofis · TR-33</div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--line)" }}>
        <div className="container" style={{
          padding: "20px 0",
          display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24,
          fontSize: 11.5, color: "rgba(245,241,232,0.5)",
          letterSpacing: "0.04em",
          flexWrap: "wrap",
        }}>
          <div>© {year} Liva Taksi · Tüm hakları saklıdır</div>
          <div style={{ display: "flex", gap: 24 }}>
            <span>Gizlilik</span>
            <span>Kullanım Koşulları</span>
            <span>KVKK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
