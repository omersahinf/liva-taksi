import { Icon } from "@/components/ui/Icon";

const items = [
  { num: "T.C.", lbl: "Resmi taksi plakası",         icon: "shield"  },
  { num: "100%", lbl: "Kasko + ferdi kaza sigortalı", icon: "check"   },
  { num: "ISO",  lbl: "Hizmet kalite standardı",      icon: "sparkle" },
  { num: "TÜRSAB", lbl: "Onaylı turizm taşımacılık", icon: "luggage" },
];

export function TrustStrip() {
  return (
    <section style={{
      background: "var(--bg)",
      borderTop: "1px solid var(--line)",
      borderBottom: "1px solid var(--line)",
      color: "var(--cream)",
    }}>
      <div className="container r-4-2" style={{
        padding: "32px 0",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 0,
      }}>
        {items.map((it, i) => (
          <div key={i} style={{
            paddingInline: 24,
            display: "flex", alignItems: "center", gap: 16,
            borderRight: i < 3 ? "1px solid var(--line)" : "none",
          }}>
            <div style={{
              width: 40, height: 40,
              borderRadius: "var(--r-sm)",
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              display: "grid", placeItems: "center",
              flexShrink: 0,
            }}>
              <Icon name={it.icon} size={18} />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--cream)", lineHeight: 1.1 }}>
                {it.num}
              </div>
              <div style={{ fontSize: 11, color: "rgba(245,241,232,0.55)", marginTop: 4, letterSpacing: "0.04em" }}>
                {it.lbl}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
