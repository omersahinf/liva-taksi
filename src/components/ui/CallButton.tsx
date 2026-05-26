import { SITE } from "@/lib/site";

type Props = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg" | "xl";
  className?: string;
  label?: string;
  showNumber?: boolean;
};

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
  xl: "px-8 py-5 text-lg",
};

const variants = {
  primary:
    "bg-accent text-bg shadow-glow hover:bg-accent-strong transition-colors",
  secondary:
    "bg-bg text-white hover:bg-[#152a4a] transition-colors",
  ghost:
    "bg-white/10 text-white backdrop-blur hover:bg-white/20 transition-colors",
};

export function CallButton({
  variant = "primary",
  size = "lg",
  className = "",
  label = "HEMEN ARA",
  showNumber = false,
}: Props) {
  return (
    <a
      href={`tel:${SITE.phone}`}
      data-event="call_click"
      aria-label={`${SITE.name}'i ara: ${SITE.phoneDisplay}`}
      className={`inline-flex items-center justify-center gap-3 rounded-full font-display font-bold tracking-wide ${sizes[size]} ${variants[variant]} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      <span>{label}</span>
      {showNumber && (
        <span className="font-sans font-semibold opacity-90">
          {SITE.phoneDisplay}
        </span>
      )}
    </a>
  );
}
