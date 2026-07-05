import { cn } from "@/lib/utils";

/**
 * Brand logo system for Mazibuko Dental Practice.
 * Concept: a modern geometric tooth formed with a subtle smile curve and a
 * medical "+" negative-space accent — minimal, premium and memorable.
 *
 * Exports:
 *  - LogoMark        : icon-only (square, favicon-ready)
 *  - Logo            : horizontal lockup (mark + wordmark + tagline)
 *  - LogoWhite       : white/monochrome lockup for dark backgrounds
 */

type MarkProps = {
  className?: string;
  /** Override colors — defaults to the brand gradient */
  monochrome?: "white" | "ink" | null;
  title?: string;
};

export function LogoMark({
  className,
  monochrome = null,
  title = "Mazibuko Dental Practice",
}: MarkProps) {
  const gradId = "ddsGrad";
  const toothFill = monochrome === "white" ? "#ffffff" : `url(#${gradId})`;
  const accent =
    monochrome === "white"
      ? "rgba(15,76,129,0.0)"
      : monochrome === "ink"
        ? "#1F2937"
        : "#ffffff";

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={title}
      className={cn("h-10 w-10", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <defs>
        <linearGradient id={gradId} x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5B2A86" />
          <stop offset="1" stopColor="#F2B705" />
        </linearGradient>
      </defs>

      {monochrome === "ink" && (
        <rect width="48" height="48" rx="12" fill="none" />
      )}

      {/* Tooth silhouette */}
      <path
        d="M24 6.5c-4.2 0-6.3-2.2-10.2-2.2C9 4.3 6 8.1 6 13.6c0 4.9 1.7 7.9 2.9 12.5 0.9 3.4 1.2 7 1.9 10.6 0.6 3.2 1.4 6.6 3.7 6.6 2.6 0 2.7-4.4 3.2-8.2 0.4-3 1.2-5.4 2.9-5.4h6.8c1.7 0 2.5 2.4 2.9 5.4 0.5 3.8 0.6 8.2 3.2 8.2 2.3 0 3.1-3.4 3.7-6.6 0.7-3.6 1-7.2 1.9-10.6C40 21.5 42 18.5 42 13.6c0-5.5-3-9.3-7.8-9.3C30.3 4.3 28.2 6.5 24 6.5Z"
        fill={toothFill}
      />

      {/* Medical cross / sparkle accent in negative space */}
      <g fill={accent} opacity={monochrome === "white" ? 0.0 : 0.95}>
        <rect x="21.6" y="12" width="4.8" height="13" rx="2.4" />
        <rect x="17.6" y="16" width="12.8" height="4.8" rx="2.4" />
      </g>
    </svg>
  );
}

type LogoProps = {
  className?: string;
  /** Show the tagline line under the wordmark */
  withTagline?: boolean;
  variant?: "color" | "white";
  markClassName?: string;
};

export function Logo({
  className,
  withTagline = false,
  variant = "color",
  markClassName,
}: LogoProps) {
  const isWhite = variant === "white";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark
        className={cn("h-9 w-9 shrink-0", markClassName)}
        monochrome={isWhite ? "white" : null}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[15px] font-extrabold tracking-tight sm:text-base",
            isWhite ? "text-white" : "text-ink"
          )}
        >
          Mazibuko{" "}
          <span className={isWhite ? "text-teal-200" : "text-teal-600"}>
            Dental
          </span>
        </span>
        {withTagline ? (
          <span
            className={cn(
              "mt-1 text-[11px] font-medium tracking-wide",
              isWhite ? "text-white/70" : "text-slate-500"
            )}
          >
            Your Smile, Our Priority
          </span>
        ) : (
          <span
            className={cn(
              "text-[11px] font-semibold uppercase tracking-[0.18em]",
              isWhite ? "text-white/70" : "text-slate-400"
            )}
          >
            Practice
          </span>
        )}
      </span>
    </span>
  );
}

export function LogoWhite(props: Omit<LogoProps, "variant">) {
  return <Logo {...props} variant="white" />;
}
