"use client";

import { SITE } from "@/lib/site";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Icon } from "@/components/ui/Icon";

type CellValue = boolean | string;

const rows: { feature: string; liva: CellValue; ride: CellValue; others: CellValue }[] = [
  { feature: "Sabit fiyat (havalimanı/şehirler arası)", liva: true,   ride: false,      others: false       },
  { feature: "Uçuş takibi & gecikme garantisi",         liva: true,   ride: false,      others: false       },
  { feature: "İngilizce/Almanca/Arapça şoför",         liva: true,   ride: "kısmen",   others: false       },
  { feature: "Mercedes E-Class & Vito filosu",          liva: true,   ride: "kısmen",   others: false       },
  { feature: "Kurumsal fatura & aylık hesap",           liva: true,   ride: false,      others: false       },
  { feature: "Önceden ödeme / rezervasyon",             liva: true,   ride: true,       others: false       },
  { feature: "Bebek koltuğu ücretsiz",                  liva: true,   ride: false,      others: "değişken"  },
  { feature: "İsme özel karşılama tabelası",            liva: true,   ride: false,      others: false       },
  { feature: "Şoför ve plaka bilgisi şeffaf",           liva: true,   ride: true,       others: false       },
  { feature: "Kart, nakit, IBAN — hepsi",               liva: true,   ride: "kart",     others: "değişken"  },
];

function Cell({ v, primary = false }: { v: CellValue; primary?: boolean }) {
  if (v === true) return (
    <span style={{
      display: "inline-grid", placeItems: "center",
      width: 26, height: 26, borderRadius: "50%",
      background: primary ? "var(--gold)" : "rgba(255,255,255,0.06)",
      color: primary ? "var(--bg)" : "var(--cream)",
    }}>
      <Icon name="check" size={14} strokeWidth={2.5} />
    </span>
  );
  if (v === false) return (
    <span style={{
      display: "inline-grid", placeItems: "center",
      width: 26, height: 26, borderRadius: "50%",
      background: "rgba(255,255,255,0.04)",
      color: "rgba(245,241,232,0.3)",
    }}>
      <Icon name="x" size={14} />
    </span>
  );
  return <span style={{ fontSize: 11, color: "rgba(245,241,232,0.6)", fontStyle: "italic", letterSpacing: "0.04em" }}>{v}</span>;
}

export function Comparison() {
  return (
    <section className="section" style={{ background: "var(--surface-2)" }}>
      <div className="container">
        <div className="r-2-1" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40, marginBottom: 56, flexWrap: "wrap" }}>
          <SectionIntro
            eyebrow="Liva farkı"
            title={<>Karşılaştırın.<br /><span className="display-italic" style={{ color: "var(--muted)" }}>Sonra karar verin.</span></>}
            desc="Bazı şeyler reklamla anlatılmaz, yan yana koyunca anlaşılır. İşte Liva'nın Mersin'deki diğer seçeneklerden farkları."
          />
          <div style={{ flexShrink: 0, color: "var(--muted)", fontSize: 12, maxWidth: 240, lineHeight: 1.6 }}>
            * Karşılaştırma piyasa gözlemine dayanır, hizmet farkları zamana göre değişebilir.
          </div>
        </div>

        <div className="dark" style={{
          background: "var(--bg)",
          borderRadius: "var(--r-xl)",
          overflow: "hidden",
          border: "1px solid var(--line)",
        }}>
          {/* Header */}
          <div className="compare-head" style={{
            display: "grid",
            gridTemplateColumns: "1.6fr repeat(3, 1fr)",
            padding: "28px 32px 24px",
            borderBottom: "1px solid var(--line)",
            background: "linear-gradient(180deg, rgba(212,175,55,0.04), transparent)",
            alignItems: "center",
          }}>
            <div style={{ fontSize: 11, letterSpacing: "0.18em", color: "rgba(245,241,232,0.5)", textTransform: "uppercase" }}>Özellik</div>
            <div style={{ textAlign: "center" }}>
              <div className="display" style={{ color: "var(--gold)", fontSize: 22 }}>Liva Taksi</div>
              <div style={{ fontSize: 10, color: "var(--gold-soft)", letterSpacing: "0.12em", marginTop: 4, textTransform: "uppercase" }}>Mersin</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div className="display" style={{ color: "var(--cream)", fontSize: 22, opacity: 0.8 }}>Çağrı uygulaması</div>
              <div style={{ fontSize: 10, color: "rgba(245,241,232,0.5)", letterSpacing: "0.12em", marginTop: 4, textTransform: "uppercase" }}>Uber, BiTaksi vb.</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div className="display" style={{ color: "var(--cream)", fontSize: 22, opacity: 0.8 }}>Sokak taksisi</div>
              <div style={{ fontSize: 10, color: "rgba(245,241,232,0.5)", letterSpacing: "0.12em", marginTop: 4, textTransform: "uppercase" }}>El kaldır</div>
            </div>
          </div>

          {rows.map((r, i) => (
            <div key={i} className="compare-row" style={{
              display: "grid",
              gridTemplateColumns: "1.6fr repeat(3, 1fr)",
              padding: "20px 32px",
              borderBottom: i < rows.length - 1 ? "1px solid var(--line)" : "none",
              alignItems: "center",
              transition: "background 0.15s",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(212,175,55,0.03)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <div style={{ fontSize: 14, color: "var(--cream)" }}>{r.feature}</div>
              <div data-label="Liva Taksi" style={{ textAlign: "center" }}><Cell v={r.liva} primary /></div>
              <div data-label="Çağrı uygulaması" style={{ textAlign: "center" }}><Cell v={r.ride} /></div>
              <div data-label="Sokak taksisi" style={{ textAlign: "center" }}><Cell v={r.others} /></div>
            </div>
          ))}

          <div style={{
            padding: "24px 32px",
            background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.05))",
            display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24,
          }}>
            <div style={{ fontSize: 13, color: "rgba(245,241,232,0.65)" }}>
              Hâlâ ikna olmadıysanız bir kere deneyin — fark belli olur.
            </div>
            <a href={`tel:${SITE.phone}`} className="btn btn-gold btn-sm">
              <Icon name="phone" size={14} /> Hemen ara
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
