interface SectionTitleProps {
  /** Bold heading, e.g. "SẢN PHẨM BÁN CHẠY". Rendered as <h2>. */
  title: string;
  /** Eyebrow line above the title (vertical bar + brand text). */
  subtitle?: string;
  /** Optional right-aligned action ("Xem tất cả →"). */
  action?: React.ReactNode;
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  action,
  className,
}: SectionTitleProps) {
  return (
    <header
      className={
        "flex items-end justify-between gap-4" + (className ? ` ${className}` : "")
      }
    >
      <div className="flex flex-col gap-2">
        {subtitle ? (
          <div className="flex items-center gap-eyebrow">
            <span className="section-eyebrow-bar shrink-0" aria-hidden />
            <p className="text-body2 font-medium text-primary">{subtitle}</p>
          </div>
        ) : null}
        <h2 className="text-h2 font-bold text-title">{title}</h2>
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}
