const variants = ["elevated", "outlined", "interactive"];
const paddings = ["none", "sm", "md", "lg"];

export default function Card({
  children, title, subtitle, headerAction, footer, variant = "default",
  padding = "md", as: Tag = "div", headingAs: Heading = "h3", className = "", ...rest
}) {
  const classes = [
    "tb-card",
    variants.includes(variant) && "tb-card--" + variant,
    "tb-card--pad-" + (paddings.includes(padding) ? padding : "md"),
    className,
  ].filter(Boolean).join(" ");

  return (
    <Tag className={classes} {...rest}>
      {(title || subtitle || headerAction) && (
        <div className="tb-card__header">
          {(title || subtitle) && (
            <div className="tb-card__titles">
              {title && <Heading className="tb-card__title">{title}</Heading>}
              {subtitle && <p className="tb-card__subtitle">{subtitle}</p>}
            </div>
          )}
          {headerAction && <div className="tb-card__action">{headerAction}</div>}
        </div>
      )}
      {children != null && <div className="tb-card__body">{children}</div>}
      {footer != null && <div className="tb-card__footer">{footer}</div>}
    </Tag>
  );
}
