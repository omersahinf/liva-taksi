import { ReactNode } from "react";

interface SectionIntroProps {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionIntro({ eyebrow, title, desc, align = "left", light = false }: SectionIntroProps) {
  return (
    <div style={{
      textAlign: align,
      maxWidth: align === "center" ? 700 : 640,
      marginInline: align === "center" ? "auto" : 0,
    }}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="display" style={{
        fontSize: "clamp(2.5rem, 5vw, 4rem)",
        margin: "20px 0 0",
        color: light ? "var(--cream)" : "var(--ink)",
        lineHeight: 1.02,
      }}>
        {title}
      </h2>
      {desc && (
        <p style={{
          marginTop: 24,
          fontSize: 17,
          lineHeight: 1.7,
          color: light ? "rgba(245,241,232,0.65)" : "var(--muted)",
          maxWidth: 540,
          marginInline: align === "center" ? "auto" : 0,
        }}>
          {desc}
        </p>
      )}
    </div>
  );
}
