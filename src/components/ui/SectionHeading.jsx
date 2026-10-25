import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

/** Eyebrow + title + optional subtitle, with a reveal animation. */
export function SectionHeading({ eyebrow, title, highlight, subtitle, align = "center", id, className }) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl sm:mb-16", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary-text">{eyebrow}</p>
      )}
      <h2 id={id} className="font-display text-h2 font-bold tracking-tight">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
