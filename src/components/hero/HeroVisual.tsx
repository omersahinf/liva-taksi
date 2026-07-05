"use client";

import { useState, useEffect } from "react";

export function HeroVisual() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const hh = time.getHours().toString().padStart(2, "0");
  const mm = time.getMinutes().toString().padStart(2, "0");

  return (
    <div style={{
      position: "relative",
      height: "100%",
      minHeight: 560,
      display: "grid",
      gridTemplateRows: "1fr auto",
      gap: 16,
    }}>
      {/* Photo card */}
      <div style={{
        position: "relative",
        borderRadius: "var(--r-xl)",
        overflow: "hidden",
        background: "var(--bg-3)",
        border: "1px solid rgba(212,175,55,0.2)",
        boxShadow: "var(--shadow-card)",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80&auto=format&fit=crop"
          alt="Liva Taksi Mercedes"
          className="img-cover"
          style={{ position: "absolute", inset: 0, filter: "brightness(0.7) saturate(0.85)" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(10,10,10,0.1) 0%, rgba(10,10,10,0.4) 60%, rgba(10,10,10,0.95) 100%)",
        }} />

        {/* Top label */}
        <div style={{
          position: "absolute", top: 24, left: 24, right: 24,
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          color: "var(--cream)",
        }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", opacity: 0.55 }}>Liva · Filo</div>
            <div className="display" style={{ fontSize: 22, marginTop: 6 }}>Mercedes E-Class</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="tabular display" style={{ fontSize: 28, color: "var(--gold)", lineHeight: 1 }}>
              {hh}:{mm}
            </div>
            <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.55, marginTop: 4 }}>
              Mersin · Türkiye
            </div>
          </div>
        </div>

        {/* Bottom — featured route */}
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 24, color: "var(--cream)" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>
            En çok talep gören
          </div>
          <div className="display" style={{ fontSize: 28, lineHeight: 1.1 }}>
            Mersin Merkez<br />
            <span style={{ opacity: 0.5 }}>→</span> Çukurova Havalimanı
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 20, gap: 16 }}>
            <div>
              <div style={{ fontSize: 10, opacity: 0.5, letterSpacing: "0.15em", textTransform: "uppercase" }}>Süre</div>
              <div className="tabular" style={{ fontSize: 18, marginTop: 4 }}>~ 55 dk</div>
            </div>
            <div style={{ flex: 1, height: 1, background: "rgba(245,241,232,0.15)", margin: "0 8px", transform: "translateY(8px)" }} />
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 10, opacity: 0.5, letterSpacing: "0.15em", textTransform: "uppercase" }}>Sabit fiyat</div>
              <div className="tabular display" style={{ fontSize: 22, color: "var(--gold)", marginTop: 4 }}>2.250 ₺</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip below */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {[
          { lbl: "Sigortalı", val: "100%" },
          { lbl: "Ortalama puan", val: "4.96★" },
          { lbl: "Cevap süresi", val: "90sn" },
        ].map((s, i) => (
          <div key={i} className="card-dark" style={{ padding: "16px 14px", textAlign: "center" }}>
            <div className="tabular" style={{ fontSize: 18, color: "var(--cream)", fontWeight: 600, fontFamily: "var(--font-display)" }}>
              {s.val}
            </div>
            <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(245,241,232,0.5)", marginTop: 4 }}>
              {s.lbl}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
