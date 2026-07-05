"use client";

import { DRIVERS } from "@/lib/drivers";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Icon } from "@/components/ui/Icon";

export function DriversSection() {
  return (
    <section className="section" style={{ background: "var(--surface-2)" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
          <SectionIntro
            eyebrow="Şoför Kadromuz"
            title={<>İsmiyle, yüzüyle,<br /><span className="display-italic" style={{ color: "var(--muted)" }}>tecrübesiyle.</span></>}
            desc="Hiçbir Liva şoförü gizli değil. Her sürücümüz kimlik kontrolünden geçer, sigortalıdır ve düzenli eğitim alır. Aracınıza kim binecek, baştan biliyorsunuz."
          />
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div className="display tabular" style={{ fontSize: 56, color: "var(--gold)", lineHeight: 1 }}>4.96</div>
            <div className="stars" style={{ marginTop: 8, justifyContent: "flex-end" }}>
              {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={14} />)}
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Ortalama puan · 8.4K oy
            </div>
          </div>
        </div>

        <div className="r-4-2 reveal" style={{
          marginTop: 64,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
        }}>
          {DRIVERS.map((d, i) => (
            <article key={d.id} style={{
              position: "relative",
              borderRadius: "var(--r-lg)",
              overflow: "hidden",
              background: "var(--ink)",
              color: "var(--cream)",
              aspectRatio: "3 / 4.2",
              transition: "transform 0.3s",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={d.photo}
                alt={d.name}
                className="img-cover"
                style={{ position: "absolute", inset: 0, filter: "grayscale(15%) contrast(1.05)" }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, rgba(10,10,10,0.05) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.95) 100%)",
              }} />

              {/* Top — rating + plate */}
              <div style={{
                position: "absolute", top: 16, left: 16, right: 16,
                display: "flex", justifyContent: "space-between", alignItems: "flex-start",
              }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "6px 10px",
                  background: "rgba(10,10,10,0.6)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(212,175,55,0.3)",
                  borderRadius: "var(--r-pill)",
                  color: "var(--gold)",
                  fontSize: 11, fontWeight: 600,
                }}>
                  <Icon name="star" size={11} />
                  <span className="tabular">{d.rating}</span>
                </div>
                <div style={{
                  padding: "6px 10px",
                  background: "rgba(10,10,10,0.6)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--r-sm)",
                  color: "var(--cream)",
                  fontSize: 10, fontWeight: 600,
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.08em",
                }}>
                  {d.plate}
                </div>
              </div>

              {/* Bottom — info */}
              <div style={{ position: "absolute", left: 20, right: 20, bottom: 20 }}>
                <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 6 }}>
                  {d.speciality}
                </div>
                <h3 className="display" style={{ fontSize: 22, margin: 0, lineHeight: 1.1 }}>{d.name}</h3>
                <div style={{ fontSize: 12, color: "rgba(245,241,232,0.7)", marginTop: 4 }}>{d.vehicle}</div>

                <div style={{ display: "flex", gap: 4, marginTop: 12, flexWrap: "wrap" }}>
                  {d.languages.map(l => (
                    <span key={l} style={{
                      padding: "3px 7px",
                      background: "rgba(212,175,55,0.12)",
                      border: "1px solid rgba(212,175,55,0.3)",
                      borderRadius: "var(--r-xs)",
                      color: "var(--gold)",
                      fontSize: 9, fontWeight: 600, letterSpacing: "0.06em",
                    }}>
                      {l}
                    </span>
                  ))}
                </div>

                <div style={{
                  display: "flex", gap: 16, marginTop: 14,
                  paddingTop: 12,
                  borderTop: "1px solid rgba(245,241,232,0.12)",
                }}>
                  <div>
                    <div className="tabular" style={{ fontSize: 16, fontWeight: 600, color: "var(--cream)" }}>
                      {d.years}<span style={{ fontSize: 11, color: "var(--gold)", marginLeft: 2 }}>yıl</span>
                    </div>
                    <div style={{ fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(245,241,232,0.5)" }}>Tecrübe</div>
                  </div>
                  <div>
                    <div className="tabular" style={{ fontSize: 16, fontWeight: 600, color: "var(--cream)" }}>
                      {(d.rides / 1000).toFixed(1)}K
                    </div>
                    <div style={{ fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(245,241,232,0.5)" }}>Yolculuk</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
