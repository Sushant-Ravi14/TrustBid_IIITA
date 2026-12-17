const variants = ["primary", "secondary", "outline", "ghost", "danger"];
const sizes = ["sm", "md", "lg"];

export default function Button({
  children, variant = "primary", size = "md", type = "button",
  disabled = false, loading = false, fullWidth = false, className = "", ...rest
}) {
  const classes = [
    "tb-btn",
    "tb-btn--" + (variants.includes(variant) ? variant : "primary"),
    "tb-btn--" + (sizes.includes(size) ? size : "md"),
    fullWidth && "tb-btn--full",
    className,
  ].filter(Boolean).join(" ");

  return (
    <button type={type} disabled={disabled || loading} aria-busy={loading || undefined}
      className={classes} {...rest}>
      {loading && <span className="tb-btn__spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
