"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { Brand } from "@/components/ui/Brand";
import { Icon } from "@/components/ui/Icon";

const nav = [
  { href: "/",                  label: "Anasayfa" },
  { href: "/havalimani-transferi", label: "Havalimanı" },
  { href: "/sehirler-arasi",    label: "Şehirler Arası" },
  { href: "/sofor-kadromuz",    label: "Şoför Kadromuz" },
  { href: "/iletisim",          label: "İletişim" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(10,10,10,0.85)" : "rgba(10,10,10,0.55)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: `1px solid ${scrolled ? "rgba(212,175,55,0.15)" : "rgba(255,255,255,0.04)"}`,
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      <div className="container" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: scrolled ? 68 : 84, transition: "height 0.3s",
      }}>
        <Link
          href="/"
          style={{
            display: "flex", alignItems: "center", gap: 12,
            textDecoration: "none", color: "var(--cream)",
          }}
        >
          <Brand size={36} />
          <div style={{ textAlign: "left" }}>
            <div style={{
              fontFamily: "var(--font-display)",
              fontSize: 22, fontWeight: 500,
              letterSpacing: "0.02em", lineHeight: 1,
              color: "var(--cream)",
            }}>
              LIVA<span style={{ color: "var(--gold)" }}>·</span>TAKSİ
            </div>
            <div style={{
              fontSize: 9, letterSpacing: "0.32em",
              color: "rgba(245,241,232,0.5)", marginTop: 4,
              textTransform: "uppercase",
            }}>
              Mersin · Est. {SITE.founded}
            </div>
          </div>
        </Link>

        <nav className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {nav.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                style={{
                  color: active ? "var(--gold)" : "rgba(245,241,232,0.75)",
                  padding: "10px 16px",
                  fontSize: 13, fontWeight: 500,
                  letterSpacing: "0.02em",
                  textDecoration: "none",
                  position: "relative",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--cream)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = active ? "var(--gold)" : "rgba(245,241,232,0.75)"; }}
              >
                {n.label}
                {active && (
                  <span style={{
                    position: "absolute", bottom: -2, left: "50%",
                    transform: "translateX(-50%)",
                    width: 16, height: 1, background: "var(--gold)",
                  }} />
                )}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href={`tel:${SITE.phone}`}
            className="hide-mobile"
            aria-label="Liva Taksi telefon numarası"
            style={{
              display: "flex", alignItems: "center", gap: 10,
              color: "var(--cream)", textDecoration: "none",
              fontSize: 13, fontWeight: 500,
            }}
          >
            <span className="live-dot" />
            <span style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>
              {SITE.phoneDisplay}
            </span>
          </a>
          <a href={`tel:${SITE.phone}`} className="btn btn-gold btn-sm" aria-label="Liva Taksi'yi ara">
            <Icon name="phone" size={14} /> Hemen Ara
          </a>
          <button
            className="show-mobile"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            style={{
              background: "none", border: 0, color: "var(--cream)",
              padding: 8, cursor: "pointer",
            }}
          >
            <Icon name={open ? "x" : "menu"} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div className="show-mobile" style={{
          padding: "16px 20px 24px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(10,10,10,0.95)",
        }}>
          {nav.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                style={{
                  display: "block", width: "100%", textAlign: "left",
                  color: active ? "var(--gold)" : "var(--cream)",
                  padding: "14px 4px",
                  fontSize: 16, textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                {n.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
