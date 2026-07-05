"use client";

import { SITE } from "@/lib/site";
import { Icon } from "./Icon";

export function FloatingActions() {
  return (
    <div style={{
      position: "fixed",
      right: 20, bottom: 20,
      zIndex: 40,
      display: "flex", flexDirection: "column", gap: 12,
    }}>
      <a
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile yaz"
        style={{
          width: 56, height: 56, borderRadius: "50%",
          background: "var(--success)",
          color: "white",
          display: "grid", placeItems: "center",
          boxShadow: "0 12px 32px rgba(37,211,102,0.4)",
          textDecoration: "none",
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.08)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
      >
        <Icon name="whatsapp" size={28} />
      </a>
      <a
        href={`tel:${SITE.phone}`}
        aria-label="Liva Taksi'yi ara"
        style={{
          width: 56, height: 56, borderRadius: "50%",
          background: "var(--gold)",
          color: "var(--bg)",
          display: "grid", placeItems: "center",
          boxShadow: "var(--shadow-glow)",
          textDecoration: "none",
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.08)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
      >
        <Icon name="phone" size={24} strokeWidth={2} />
      </a>
    </div>
  );
}
