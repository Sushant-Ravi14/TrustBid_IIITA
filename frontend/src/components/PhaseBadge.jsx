const phases = new Set(["COMMIT", "REVEAL", "ENDED", "SETTLED", "DISPUTED"]);

export default function PhaseBadge({ phase, size = "md", showDot = true, className = "", ...rest }) {
  const input = String(phase ?? "").trim().toUpperCase();
  const name = phases.has(input) ? input : "UNKNOWN";
  const scale = size === "sm" ? "sm" : "md";

  return (
    <span
      role="status"
      aria-label={`Auction phase: ${name}`}
      className={`tb-phase-badge tb-phase-badge--${name.toLowerCase()} tb-phase-badge--${scale} ${className}`.trim()}
      {...rest}
    >
      {showDot && <span className="tb-phase-badge__dot" aria-hidden="true" />}
      {name}
    </span>
  );
}
