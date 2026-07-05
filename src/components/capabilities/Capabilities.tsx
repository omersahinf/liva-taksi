import { CAPABILITIES } from "@/lib/capabilities";
import { Icon } from "@/components/ui/Icon";

export function Capabilities() {
  return (
    <section className="section dark" style={{
      background: "linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "60%", height: "100%",
        backgroundImage:
          "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse at 100% 50%, black 20%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(ellipse at 100% 50%, black 20%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative" }}>
        <div className="r-stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="eyebrow">2015&apos;ten beri Mersin&apos;de</div>
            <h2 className="display" style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              margin: "20px 0 0",
              color: "var(--cream)",
              lineHeight: 1.02,
            }}>
              Bir kişiyle başladık.<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>52 binden fazla</span> yolculuk sonra,<br />
              hala aynı titizlik.
            </h2>
            <p style={{
              marginTop: 28, fontSize: 16, lineHeight: 1.75,
              color: "rgba(245,241,232,0.7)", maxWidth: 520,
            }}>
              Liva Taksi 2015&apos;te Mersin Yenişehir&apos;de tek bir araçla yola çıktı.
              Bugün <strong style={{ color: "var(--cream)" }}>30+ araçlı bir filo</strong> ve
              havalimanı transferinden kurumsal yıllık anlaşmalara,
              gece geç saat yolculuğundan çok dilli turist hizmetine kadar
              Mersin&apos;in en geniş hizmet ağı.
            </p>

            <div style={{
              marginTop: 36,
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: 24, maxWidth: 460,
            }}>
              {[
                { num: "30+", lbl: "Mercedes & araç" },
                { num: "12",  lbl: "Şoför kadrosu"   },
                { num: "3",   lbl: "Dil seçeneği"    },
                { num: "52K", lbl: "Yolculuk"         },
              ].map((s, i) => (
                <div key={i} style={{ borderLeft: "1px solid rgba(212,175,55,0.3)", paddingLeft: 16 }}>
                  <div className="display tabular" style={{ fontSize: 36, color: "var(--gold)", lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(245,241,232,0.55)", marginTop: 8 }}>
                    {s.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Capabilities grid */}
          <div className="reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {CAPABILITIES.map((c, i) => (
              <div key={c.title} className="card-dark" style={{
                padding: "24px 22px",
                gridColumn: i === 0 ? "1 / -1" : "auto",
              }}>
                <div style={{
                  width: 40, height: 40,
                  borderRadius: "var(--r-sm)",
                  background: "rgba(212,175,55,0.10)",
                  border: "1px solid rgba(212,175,55,0.25)",
                  color: "var(--gold)",
                  display: "grid", placeItems: "center",
                  marginBottom: 16,
                }}>
                  <Icon name={c.icon} size={20} />
                </div>
                <h3 className="display" style={{ fontSize: 22, margin: 0, color: "var(--cream)" }}>
                  {c.title}
                </h3>
                <p style={{ fontSize: 13, color: "rgba(245,241,232,0.6)", marginTop: 8, lineHeight: 1.6 }}>
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
