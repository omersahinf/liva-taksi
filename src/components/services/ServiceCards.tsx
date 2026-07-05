import { SERVICES } from "@/lib/services";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Icon } from "@/components/ui/Icon";

export function ServiceCards() {
  const [airport, city, intercity] = SERVICES;

  return (
    <section className="section" style={{ background: "var(--surface)" }}>
      <div className="container">
        <SectionIntro
          eyebrow="Hizmetlerimiz"
          title={<>Üç hizmet,<br /><span style={{ color: "var(--muted)" }} className="display-italic">aynı titizlik.</span></>}
          desc="Şehir içinde taksimetre, havalimanı ve şehirler arasında sabit fiyat. Her birinde aynı temiz araç, aynı kibar şoför."
        />

        <div className="r-stack reveal" style={{
          marginTop: 64,
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 24,
        }}>
          {/* Featured — Airport */}
          <article
            style={{
              position: "relative",
              borderRadius: "var(--r-xl)",
              overflow: "hidden",
              minHeight: 540,
              background: "var(--bg)",
              color: "var(--cream)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={airport.photo}
              alt={airport.title}
              className="img-cover"
              style={{ position: "absolute", inset: 0, filter: "brightness(0.55) saturate(0.9)" }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,0.95) 100%)",
            }} />
            <div style={{ position: "relative", padding: 40, height: "100%", display: "flex", flexDirection: "column" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8, alignSelf: "flex-start",
                padding: "8px 14px",
                background: "var(--gold)", color: "var(--bg)",
                borderRadius: "var(--r-pill)",
                fontSize: 10, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase",
              }}>
                <Icon name="sparkle" size={12} strokeWidth={2} />
                En çok talep gören
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: 12, color: "var(--gold)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 12 }}>
                {airport.subtitle}
              </div>
              <h3 className="display" style={{ fontSize: 56, margin: 0, lineHeight: 1 }}>
                {airport.title}
              </h3>
              <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.6, color: "rgba(245,241,232,0.75)", maxWidth: 480 }}>
                {airport.description}
              </p>
              <ul style={{
                listStyle: "none", padding: 0, margin: "24px 0 0",
                display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 24px",
              }}>
                {airport.bullets.map((b, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: "rgba(245,241,232,0.85)" }}>
                    <span style={{ color: "var(--gold)", flexShrink: 0 }}><Icon name="check" size={14} strokeWidth={2} /></span>
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href="/havalimani-transferi"
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  marginTop: 32, color: "var(--gold)",
                  fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 600, letterSpacing: "0.02em",
                  textDecoration: "none",
                }}
              >
                Detaylı incele <Icon name="arrow-right" size={18} />
              </a>
            </div>
          </article>

          {/* Right column — City + Intercity */}
          <div style={{ display: "grid", gap: 24 }}>
            {[city, intercity].map((svc, idx) => (
              <article
                key={svc.id}
                style={{
                  position: "relative",
                  borderRadius: "var(--r-xl)",
                  overflow: "hidden",
                  background: "var(--cream)",
                  padding: 32,
                  minHeight: 258,
                  display: "flex", flexDirection: "column",
                }}
              >
                <div style={{ fontSize: 11, color: "var(--gold-2)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 8, fontWeight: 600 }}>
                  {svc.subtitle}
                </div>
                <h3 className="display" style={{ fontSize: 36, margin: 0, color: "var(--ink)", lineHeight: 1.05 }}>
                  {svc.title}
                </h3>
                <p style={{ marginTop: 12, fontSize: 14, lineHeight: 1.6, color: "var(--muted)", flex: 1 }}>
                  {svc.description}
                </p>
                {idx === 1 && (
                  <a
                    href="/sehirler-arasi"
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      color: "var(--ink)", fontWeight: 600, fontSize: 13,
                      marginTop: 16, textDecoration: "none",
                    }}
                  >
                    Detaylı incele <Icon name="arrow-right" size={16} strokeWidth={2} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
