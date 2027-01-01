interface SectionHeadingProps {
  heading: string;
  highlight: string;
  subtitle: string;
  align?: "left" | "center";
}

export function SectionHeading({
  heading,
  highlight,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center" ? "mx-auto mb-14 max-w-2xl text-center" : "mb-12 max-w-2xl"
      }
    >
      <h2 className="display-heading text-3xl font-semibold sm:text-4xl lg:text-[2.75rem]">
        <span style={{ color: "var(--text-primary)" }}>{heading} </span>
        <span style={{ color: "var(--accent)" }}>{highlight}</span>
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
