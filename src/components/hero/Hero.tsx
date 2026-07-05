"use client";

import { SITE } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { HeroVisual } from "./HeroVisual";

const availableTaxis = 14;
const avgPickup = "6 dk";
const yearsSince = new Date().getFullYear() - SITE.founded;

export function Hero() {
  return (
    <section
      className="dark noise"
      style={{
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(800px 500px at 80% 10%, rgba(212,175,55,0.10), transparent 60%),
          radial-gradient(600px 400px at 10% 100%, rgba(212,175,55,0.06), transparent 60%),
          linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)
        `,
      }}
    >
      {/* Fine grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
        maskImage: "radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)",
      }} />

      <div className="container r-stack" style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
        gap: 64,
        alignItems: "center",
        paddingTop: "clamp(4rem, 8vw, 8rem)",
        paddingBottom: "clamp(4rem, 8vw, 8rem)",
      }}>
        {/* Left column */}
        <div>
          {/* Live status pill */}
          <div className="rise rise-1" style={{
            display: "inline-flex", alignItems: "center", gap: 14,
            padding: "10px 16px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "var(--r-pill)",
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(10px)",
            fontSize: 12,
          }}>
            <span className="live-dot" />
            <span style={{ color: "rgba(245,241,232,0.85)" }}>
              Şu anda <strong style={{ color: "var(--cream)" }}>{availableTaxis} taksi</strong> müsait
            </span>
            <span style={{ color: "rgba(245,241,232,0.4)" }}>·</span>
            <span style={{ color: "rgba(245,241,232,0.6)" }}>
              Ort. ulaşım <strong style={{ color: "var(--gold)" }}>{avgPickup}</strong>
            </span>
          </div>

          {/* Headline */}
          <h1 className="display rise rise-2" style={{
            fontSize: "clamp(3.2rem, 7vw, 6.5rem)",
            marginTop: 32, marginBottom: 0,
            color: "var(--cream)",
          }}>
            Mersin&apos;in en
            <br />
            <span style={{ color: "var(--gold)" }} className="display-italic">güvenilir</span> taksisi.
            <br />
            <span style={{
              fontSize: "0.5em",
              fontFamily: "var(--font-sans)",
              fontWeight: 400,
              letterSpacing: "0.02em",
              color: "rgba(245,241,232,0.55)",
              lineHeight: 1.3,
              display: "inline-block",
              marginTop: 16,
            }}>
              Bir aile, üç kuşak,{" "}
              <span style={{ color: "var(--cream)" }}>{yearsSince} yıllık</span> şoför kadrosu.
            </span>
          </h1>

          {/* Brand story */}
          <p className="rise rise-3" style={{
            marginTop: 32, fontSize: 16, lineHeight: 1.7,
            color: "rgba(245,241,232,0.7)", maxWidth: 540,
          }}>
            2015&apos;ten beri Mersin&apos;de hizmet veriyoruz.{" "}
            <strong style={{ color: "var(--cream)" }}>Sabit fiyat</strong>,
            {" "}uçuş takibi,{" "}
            <strong style={{ color: "var(--cream)" }}>İngilizce-Almanca-Arapça</strong> bilen şoförler,
            tertemiz Mercedes filosu. Sürpriz yok, gecikme yok, makbuz var.
          </p>

          {/* CTA stack */}
          <div className="rise rise-4" style={{ marginTop: 40 }}>
            <a
              href={`tel:${SITE.phone}`}
              aria-label={`Liva Taksi'yi ara: ${SITE.phoneDisplay}`}
              style={{
                display: "flex", alignItems: "center",
                background: "var(--gold)", color: "var(--bg)",
                padding: "20px 28px",
                borderRadius: "var(--r-md)",
                textDecoration: "none",
                gap: 16,
                boxShadow: "var(--shadow-glow)",
                maxWidth: 520,
                transition: "transform 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-2px)"; el.style.background = "var(--gold-2)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.background = "var(--gold)"; }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: "var(--r-sm)",
                background: "var(--bg)", color: "var(--gold)",
                display: "grid", placeItems: "center", flexShrink: 0,
              }}>
                <Icon name="phone" size={26} strokeWidth={2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.65 }}>
                  Hemen Ara · 7/24
                </div>
                <div className="tabular" style={{
                  fontSize: 28, fontWeight: 700,
                  fontFamily: "var(--font-sans)",
                  letterSpacing: "0.02em",
                  marginTop: 2, lineHeight: 1,
                }}>
                  {SITE.phoneDisplay}
                </div>
              </div>
              <Icon name="arrow-right" size={24} strokeWidth={2} />
            </a>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12, maxWidth: 520 }}>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ile iletişime geç"
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  background: "rgba(37,211,102,0.10)",
                  border: "1px solid rgba(37,211,102,0.35)",
                  color: "var(--cream)",
                  padding: "16px 20px",
                  borderRadius: "var(--r-md)",
                  textDecoration: "none",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(37,211,102,0.18)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(37,211,102,0.10)"; }}
              >
                <span style={{ color: "var(--success)" }}><Icon name="whatsapp" size={22} /></span>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.6, letterSpacing: "0.08em", textTransform: "uppercase" }}>WhatsApp</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 1 }}>Soru sor</div>
                </div>
              </a>
              <a
                href="/havalimani-transferi"
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "var(--cream)",
                  padding: "16px 20px",
                  borderRadius: "var(--r-md)",
                  textDecoration: "none",
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.08)"; el.style.borderColor = "var(--gold)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.04)"; el.style.borderColor = "rgba(255,255,255,0.12)"; }}
              >
                <span style={{ color: "var(--gold)" }}><Icon name="route" size={22} /></span>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.6, letterSpacing: "0.08em", textTransform: "uppercase" }}>Rezervasyon</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 1 }}>Fiyat hesapla</div>
                </div>
              </a>
            </div>
          </div>

          {/* Stat strip */}
          <div className="rise rise-5 hero-stats" style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 0,
            marginTop: 64,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 28,
            maxWidth: 580,
          }}>
            {[
              { val: yearsSince, unit: "yıl", lbl: "Tecrübe" },
              { val: "52K+",     unit: "",    lbl: "Tamamlanan yolculuk" },
              { val: "4.96",     unit: "",    lbl: "Müşteri puanı" },
              { val: "7/24",     unit: "",    lbl: "Operasyon" },
            ].map((s, i) => (
              <div key={i} style={{
                paddingLeft: i === 0 ? 0 : 20,
                borderLeft: i === 0 ? "none" : "1px solid rgba(255,255,255,0.08)",
              }}>
                <div className="display tabular" style={{ fontSize: 32, color: "var(--cream)", lineHeight: 1 }}>
                  {s.val}
                  {s.unit && <span style={{ fontSize: 14, color: "var(--gold)", marginLeft: 4, fontFamily: "var(--font-sans)" }}>{s.unit}</span>}
                </div>
                <div style={{
                  marginTop: 8, fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(245,241,232,0.45)",
                }}>
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="hide-mobile rise rise-4" style={{ position: "relative", alignSelf: "stretch" }}>
          <HeroVisual />
        </div>
      </div>

      {/* Bottom decorative band */}
      <div style={{
        borderTop: "1px solid rgba(212,175,55,0.15)",
        background: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(20px)",
      }}>
        <div className="container fade-edges" style={{
          display: "flex", alignItems: "center", gap: 48,
          padding: "16px 0",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}>
          {[
            "Çukurova Havalimanı transferi",
            "Adana Havalimanı transferi",
            "Mersin → Adana sabit fiyat",
            "İngilizce konuşan şoför",
            "Kurumsal fatura",
            "VIP Mercedes filosu",
            "7/24 gece transferi",
            "Bebek koltuğu ücretsiz",
          ].map((t, i) => (
            <span key={i} style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              fontSize: 12,
              color: "rgba(245,241,232,0.55)",
              letterSpacing: "0.04em",
            }}>
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--gold)" }} />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
