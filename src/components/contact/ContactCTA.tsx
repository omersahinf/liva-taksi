import { SITE } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";

export function ContactCTA() {
  return (
    <section className="dark" style={{
      background: "linear-gradient(180deg, var(--bg-2) 0%, var(--bg) 100%)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 800, height: 400,
        background: "radial-gradient(circle, rgba(212,175,55,0.15), transparent 70%)",
        pointerEvents: "none",
      }} />
      <div className="container" style={{
        position: "relative",
        paddingBlock: "clamp(5rem, 9vw, 9rem)",
        textAlign: "center",
      }}>
        <div className="eyebrow no-line" style={{ justifyContent: "center" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)" }} />
          7 gün 24 saat aktif
        </div>
        <h2 className="display" style={{
          fontSize: "clamp(3rem, 7vw, 6rem)",
          color: "var(--cream)",
          margin: "24px 0",
          lineHeight: 1.02,
        }}>
          Tek bir telefon,<br />
          <span className="display-italic" style={{ color: "var(--gold)" }}>kapınızdayız.</span>
        </h2>
        <p style={{
          fontSize: 16, color: "rgba(245,241,232,0.65)",
          maxWidth: 540, marginInline: "auto", lineHeight: 1.7,
        }}>
          Acil mi? Bir saatlik notla mı? Yarın sabah erken uçuş mu?
          Hepsi için tek bir numara yeterli.
        </p>

        <div style={{
          marginTop: 40,
          display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 14,
        }}>
          <a href={`tel:${SITE.phone}`} className="btn btn-gold btn-xl" style={{ fontSize: 18, padding: "22px 44px" }}>
            <Icon name="phone" size={20} strokeWidth={2} />
            {SITE.phoneDisplay}
          </a>
          <div style={{ fontSize: 12, color: "rgba(245,241,232,0.5)", letterSpacing: "0.08em" }}>
            veya WhatsApp ile{" "}
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--success)", textDecoration: "underline", fontWeight: 600 }}
            >
              buradan
            </a>{" "}
            yazın
          </div>
        </div>
      </div>
    </section>
  );
}
