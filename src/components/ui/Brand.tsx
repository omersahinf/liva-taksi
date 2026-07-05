interface BrandProps {
  size?: number;
  color?: string;
}

export function Brand({ size = 32, color }: BrandProps) {
  const c = color || "var(--gold)";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="0.5" y="0.5" width="39" height="39" rx="2" fill="none" stroke={c} strokeWidth="1" opacity="0.6"/>
      <g fill={c}>
        <path d="M11 9 L11 31 L23 31 L23 27 L15 27 L15 9 Z"/>
        <rect x="25" y="9" width="4" height="22"/>
      </g>
      <circle cx="29" cy="11" r="1.5" fill="var(--bg, #0a0a0a)" stroke={c} strokeWidth="0.5"/>
    </svg>
  );
}
