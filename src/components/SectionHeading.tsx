interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  highlight: string;
  subtitle: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  highlight,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      {eyebrow && (
        <p
          className="mono-tag mb-3 text-[11px]"
          style={{ color: "var(--accent)" }}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="display-title text-3xl font-semibold sm:text-4xl lg:text-[2.65rem]">
        <span style={{ color: "var(--text-primary)" }}>{heading} </span>
        <span style={{ color: "var(--text-secondary)" }}>{highlight}</span>
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
