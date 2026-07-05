"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Icon } from "@/components/ui/Icon";

const districts = [
  { id: "anamur",     name: "Anamur",     x: 70,  y: 380, dot: 14, label: "left"   },
  { id: "bozyazi",    name: "Bozyazı",    x: 150, y: 355, dot: 10, label: "bottom" },
  { id: "aydincik",   name: "Aydıncık",   x: 240, y: 320, dot: 9,  label: "bottom" },
  { id: "gulnar",     name: "Gülnar",     x: 300, y: 230, dot: 9,  label: "top"    },
  { id: "silifke",    name: "Silifke",    x: 410, y: 290, dot: 12, label: "bottom" },
  { id: "erdemli",    name: "Erdemli",    x: 540, y: 260, dot: 11, label: "bottom" },
  { id: "camliyayla", name: "Çamlıyayla", x: 580, y: 130, dot: 9,  label: "top"    },
  { id: "mezitli",    name: "Mezitli",    x: 660, y: 240, dot: 11, label: "bottom" },
  { id: "yenisehir",  name: "Yenişehir",  x: 720, y: 230, dot: 18, label: "top",   center: true },
  { id: "akdeniz",    name: "Akdeniz",    x: 760, y: 245, dot: 11, label: "right"  },
  { id: "toroslar",   name: "Toroslar",   x: 740, y: 160, dot: 11, label: "top"    },
  { id: "tarsus",     name: "Tarsus",     x: 850, y: 220, dot: 13, label: "right"  },
];

export function MersinMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const center = districts.find(d => d.center)!;

  return (
    <section className="section" style={{ background: "var(--surface)" }}>
      <div className="container">
        <SectionIntro
          eyebrow="Hizmet Bölgemiz"
          title={<>Anamur&apos;dan Tarsus&apos;a,<br /><span className="display-italic" style={{ color: "var(--muted)" }}>tüm Mersin&apos;iniz.</span></>}
          desc="220 km'lik Akdeniz kıyı şeridinde 12 ilçe, 60+ mahalle. Şehir merkezinde 5-10 dk; ilçelerde önceden çağrı ile dakikasında."
        />

        <div className="r-stack reveal" style={{
          marginTop: 56,
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr",
          gap: 56,
          alignItems: "center",
        }}>
          {/* Map */}
          <div style={{
            position: "relative",
            borderRadius: "var(--r-xl)",
            background: "linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)",
            padding: "32px 24px",
            border: "1px solid var(--line-light)",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 24, left: 32, zIndex: 2, color: "var(--cream)" }}>
              <div style={{ fontSize: 10, letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>Hizmet Haritası</div>
              <div className="display" style={{ fontSize: 18, marginTop: 4 }}>Mersin · TR-33</div>
            </div>
            <div style={{
              position: "absolute", top: 24, right: 32, zIndex: 2,
              color: "rgba(245,241,232,0.6)",
              fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", textAlign: "right",
            }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)" }} />
                  Liva merkez
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", border: "1px solid var(--gold)" }} />
                  Servis bölgesi
                </span>
              </div>
            </div>

            <svg viewBox="0 0 1000 480" style={{ width: "100%", height: "auto", display: "block" }}>
              {[60,140,220,300,380].map(y => (
                <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="rgba(212,175,55,0.06)" />
              ))}
              {[100,250,400,550,700,850].map(x => (
                <line key={x} x1={x} y1="0" x2={x} y2="480" stroke="rgba(212,175,55,0.06)" />
              ))}
              <path d="M 0 460 L 1000 460 L 1000 480 L 0 480 Z" fill="rgba(37,211,102,0.04)" />
              <path d="M 0 420 Q 200 400 400 380 T 800 320 T 1000 280" fill="none" stroke="rgba(212,175,55,0.15)" strokeWidth="1" strokeDasharray="2 4" />
              <text x="990" y="455" textAnchor="end" fontSize="11" fill="rgba(245,241,232,0.3)" letterSpacing="3" style={{ fontFamily: "var(--font-sans)" }}>AKDENİZ</text>

              {districts.filter(d => !d.center).map(d => (
                <line key={d.id} x1={center.x} y1={center.y} x2={d.x} y2={d.y} stroke="rgba(212,175,55,0.12)" strokeWidth="1" />
              ))}

              <circle cx="720" cy="230" r="80"  fill="none" stroke="rgba(212,175,55,0.10)" strokeDasharray="2 3" />
              <circle cx="720" cy="230" r="160" fill="none" stroke="rgba(212,175,55,0.07)" strokeDasharray="2 3" />
              <circle cx="720" cy="230" r="280" fill="none" stroke="rgba(212,175,55,0.05)" strokeDasharray="2 3" />

              {districts.map(d => {
                const isHovered = hovered === d.id;
                const isCenter = !!d.center;
                return (
                  <g
                    key={d.id}
                    onMouseEnter={() => setHovered(d.id)}
                    onMouseLeave={() => setHovered(null)}
                    style={{ cursor: "pointer" }}
                  >
                    {isCenter && (
                      <circle cx={d.x} cy={d.y} r={d.dot + 8} fill="rgba(212,175,55,0.15)">
                        <animate attributeName="r" values={`${d.dot+8};${d.dot+16};${d.dot+8}`} dur="2.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.6;0;0.6" dur="2.5s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle
                      cx={d.x} cy={d.y} r={d.dot / 2}
                      fill={isCenter ? "var(--gold)" : isHovered ? "var(--gold)" : "transparent"}
                      stroke="var(--gold)"
                      strokeWidth={isCenter ? 0 : 1.5}
                    />
                    <text
                      x={d.label === "right" ? d.x + d.dot/2 + 8 : d.label === "left" ? d.x - d.dot/2 - 8 : d.x}
                      y={d.label === "top" ? d.y - d.dot/2 - 10 : d.label === "bottom" ? d.y + d.dot/2 + 18 : d.y + 4}
                      textAnchor={d.label === "right" ? "start" : d.label === "left" ? "end" : "middle"}
                      fontSize={isCenter ? 16 : 13}
                      fontWeight={isCenter ? 600 : 500}
                      fill={isCenter || isHovered ? "var(--cream)" : "rgba(245,241,232,0.65)"}
                      style={{ fontFamily: "var(--font-display)", transition: "fill 0.2s" }}
                    >
                      <title>{d.name}</title>
                      {d.name}
                    </text>
                  </g>
                );
              })}

              <g transform="translate(50, 60)" opacity="0.5">
                <circle cx="0" cy="0" r="18" fill="none" stroke="rgba(212,175,55,0.3)" strokeWidth="1" />
                <path d="M 0 -14 L 3 0 L 0 4 L -3 0 Z" fill="var(--gold)" />
                <text y="-22" fontSize="9" fill="rgba(245,241,232,0.6)" textAnchor="middle" letterSpacing={2}>K</text>
              </g>
            </svg>
          </div>

          {/* Districts list */}
          <div>
            <div className="eyebrow no-line" style={{ color: "var(--muted)" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)" }} />
              12 ilçe — hepsinde aktif hizmet
            </div>

            <div style={{
              marginTop: 24,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1px",
              background: "var(--line-light)",
              borderRadius: "var(--r-md)",
              overflow: "hidden",
              border: "1px solid var(--line-light)",
            }}>
              {districts.map(d => (
                <div
                  key={d.id}
                  onMouseEnter={() => setHovered(d.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    background: hovered === d.id ? "var(--surface-2)" : "var(--surface)",
                    padding: "14px 18px",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    cursor: "pointer",
                    transition: "background 0.15s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {d.center && (
                      <span style={{ fontSize: 10, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>MERKEZ</span>
                    )}
                    <span style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--font-display)" }}>
                      {d.name}
                    </span>
                  </div>
                  <Icon name="chevron-right" size={14} strokeWidth={1.5} />
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 20, padding: 16,
              background: "var(--cream)",
              borderRadius: "var(--r-md)",
              fontSize: 13, color: "var(--ink-2)", lineHeight: 1.6,
            }}>
              <strong style={{ color: "var(--ink)" }}>İlçe dışı?</strong> Mersin sınırları dışına (Adana, Antalya, Konya...)
              şehirler arası sabit fiyatla hizmet veriyoruz.{" "}
              <a href={`tel:${SITE.phone}`} style={{ color: "var(--gold-2)", textDecoration: "underline", fontWeight: 600 }}>Arayın</a>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
