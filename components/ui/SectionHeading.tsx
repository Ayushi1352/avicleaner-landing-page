import { Icon } from "@/components/ui/Icon";

/** Small rounded chip above a heading, with a sparkle (mint on light sections, see-through on dark ones) */
export const SectionLabel = ({ text, light = false, className = "" }: { text: string; light?: boolean; className?: string }) => (
  <p
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold sm:text-[0.8125rem] ${
      light ? "bg-[var(--color-white-10)] text-[var(--color-lime)]" : "bg-[var(--color-bg-chip)] text-[var(--color-primary-strong)]"
    } ${className}`}
  >
    <Icon name="HiSparkles" className="size-3.5" />
    {text}
  </p>
);

/** Title text with its highlighted words (titleAccent) in green (lime on dark sections) */
export const HeadingText = ({ titleTop, titleAccent, titleBottom, light = false }: { titleTop?: string; titleAccent: string; titleBottom?: string; light?: boolean }) => (
  <>
    {titleTop && `${titleTop} `}
    <span className={light ? "text-[var(--color-lime)]" : "text-[var(--color-primary)]"}>{titleAccent}</span>
    {titleBottom && ` ${titleBottom}`}
  </>
);

/** Same size and weight for every section title */
export const headingClass = "text-balance font-display text-[1.875rem] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[2.375rem] lg:text-[2.75rem]";

type SectionHeadingProps = {
  label: string;
  titleTop?: string;
  titleAccent: string;
  titleBottom?: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  descriptionClassName?: string;
  className?: string;
};

/** Section intro used across the page: chip, title with a highlight, optional text */
export const SectionHeading = ({ label, titleTop, titleAccent, titleBottom, description, align = "left", light = false, descriptionClassName = "", className = "" }: SectionHeadingProps) => {
  const center = align === "center";

  return (
    <div data-reveal className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      <SectionLabel text={label} light={light} />
      <h2 className={`mt-4 ${headingClass} ${light ? "text-[var(--color-white)]" : "text-[var(--color-heading)]"}`}>
        <HeadingText titleTop={titleTop} titleAccent={titleAccent} titleBottom={titleBottom} light={light} />
      </h2>
      {description && (
        <p className={`mt-3 text-sm leading-relaxed sm:text-[1rem] ${light ? "text-[var(--color-white-70)]" : "text-[var(--color-text-muted)]"} ${descriptionClassName}`}>{description}</p>
      )}
    </div>
  );
};
