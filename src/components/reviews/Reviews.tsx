"use client";

import { REVIEWS } from "@/lib/reviews";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Icon } from "@/components/ui/Icon";

export function Reviews() {
  const ratingBars = [
    { stars: 5, pct: 92 },
    { stars: 4, pct: 6  },
    { stars: 3, pct: 1  },
    { stars: 2, pct: 0.5 },
    { stars: 1, pct: 0.5 },
  ];

  return (
    <section className="section dark" style={{ background: "var(--bg)", position: "relative", overflow: "hidden" }}>
      <div className="container" style={{ position: "relative" }}>
        <div className="r-stack" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "flex-start" }}>
          {/* Left sticky */}
          <div style={{ position: "sticky", top: 100 }}>
            <SectionIntro
              light
              eyebrow="Müşteri Yorumları"
              title={<>Yıldızlar<br /><span className="display-italic" style={{ color: "var(--gold)" }}>tesadüf değil.</span></>}
              desc="Google, Tripadvisor ve sosyal medyadan gerçek müşteri yorumları. Sadece pozitifleri değil — eleştirileri de okuyoruz, gelişiyoruz."
            />

            <div style={{
              marginTop: 40, padding: 24,
              background: "rgba(212,175,55,0.06)",
              border: "1px solid rgba(212,175,55,0.2)",
              borderRadius: "var(--r-lg)",
            }}>
              <div className="display tabular" style={{ fontSize: 72, color: "var(--gold)", lineHeight: 1 }}>4.96</div>
              <div className="stars" style={{ marginTop: 8 }}>
                {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={18} />)}
              </div>
              <div style={{ fontSize: 12, color: "rgba(245,241,232,0.65)", marginTop: 12, lineHeight: 1.6 }}>
                <strong style={{ color: "var(--cream)" }}>8,412</strong> doğrulanmış oy
                <span style={{ opacity: 0.5 }}> · </span>Son 12 ay
              </div>
              <div style={{ marginTop: 20, display: "grid", gap: 6 }}>
                {ratingBars.map(r => (
                  <div key={r.stars} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 11, color: "rgba(245,241,232,0.6)" }}>
                    <span style={{ width: 16, textAlign: "right" }}>{r.stars}★</span>
                    <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ width: `${r.pct}%`, height: "100%", background: "var(--gold)" }} />
                    </div>
                    <span className="tabular" style={{ width: 36, textAlign: "right" }}>{r.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — review cards */}
          <div className="r-stack-tight reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {REVIEWS.map((r, i) => (
              <article key={i} style={{
                padding: 28,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--line)",
                borderRadius: "var(--r-lg)",
                position: "relative",
                transition: "border-color 0.3s",
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.3)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--line)"; }}
              >
                <span style={{ position: "absolute", top: 20, right: 20, color: "var(--gold)", opacity: 0.5 }}>
                  <Icon name="quote" size={28} />
                </span>
                <div className="stars">
                  {Array.from({ length: r.rating }).map((_, j) => <Icon key={j} name="star" size={13} />)}
                </div>
                <p style={{
                  marginTop: 16, fontSize: 14.5, lineHeight: 1.7,
                  color: "rgba(245,241,232,0.85)",
                  fontFamily: "var(--font-sans)",
                }}>
                  {r.text}
                </p>
                <div style={{
                  marginTop: 20, paddingTop: 16,
                  borderTop: "1px solid var(--line)",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--cream)" }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: "rgba(245,241,232,0.5)", marginTop: 2 }}>{r.role}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(245,241,232,0.4)" }}>{r.date}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
