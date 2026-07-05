"use client";

import { useState } from "react";
import { FAQS } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Icon } from "@/components/ui/Icon";

export function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="section" style={{ background: "var(--surface)" }}>
      <div className="container">
        <div className="r-stack" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80, alignItems: "flex-start" }}>
          <div className="faq-sticky" style={{ position: "sticky", top: 100 }}>
            <SectionIntro
              eyebrow="Sıkça Sorulanlar"
              title={<>Aklınızdaki<br /><span className="display-italic" style={{ color: "var(--muted)" }}>soruların yanıtı.</span></>}
              desc="Cevabı burada bulamadıysanız, çekinmeden arayın. Aramak isterseniz numaramız sayfanın üstünde."
            />
            <div style={{ marginTop: 32 }}>
              <a href={`tel:${SITE.phone}`} className="btn btn-light btn-lg">
                <Icon name="phone" size={16} /> Bana sor — {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div style={{
            background: "var(--surface-2)",
            borderRadius: "var(--r-xl)",
            padding: "8px 32px",
            border: "1px solid var(--line-light)",
          }}>
            {FAQS.map((f, i) => (
              <div key={i} style={{ borderBottom: i === FAQS.length - 1 ? "none" : "1px solid var(--line-light)" }}>
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  style={{
                    width: "100%",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    gap: 24,
                    padding: "22px 4px",
                    background: "none", border: 0,
                    color: "var(--ink)",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                  }}
                >
                  <div style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 22, fontWeight: 500,
                    letterSpacing: "-0.01em",
                  }}>
                    {f.q}
                  </div>
                  <span style={{
                    width: 32, height: 32,
                    borderRadius: "50%",
                    background: open === i ? "var(--gold)" : "var(--cream)",
                    color: open === i ? "var(--bg)" : "var(--ink)",
                    display: "grid", placeItems: "center",
                    flexShrink: 0,
                    transition: "transform 0.3s, background 0.2s",
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}>
                    <Icon name="plus" size={14} strokeWidth={2.5} />
                  </span>
                </button>
                <div style={{
                  maxHeight: open === i ? 400 : 0,
                  overflow: "hidden",
                  transition: "max-height 0.4s ease",
                }}>
                  <p style={{
                    margin: 0,
                    padding: "0 4px 26px 4px",
                    fontSize: 15, lineHeight: 1.7,
                    color: "var(--muted)",
                    maxWidth: 640,
                  }}>
                    {f.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
