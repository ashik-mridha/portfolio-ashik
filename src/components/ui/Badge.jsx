import { cn } from "@/lib/utils";

const TONES = {
  primary: "border-primary/30 bg-primary/10 text-primary-text",
  accent: "border-accent/30 bg-accent/10 text-accent-text",
  neutral: "border-line bg-fg/5 text-muted",
};

/** Small pill used for status, eyebrows and categories. */
export function Badge({ tone = "primary", className, children, ...rest }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        TONES[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

/** Compact tech tag (used on project cards). */
export function Tag({ className, children, ...rest }) {
  return (
    <span
      className={cn("rounded-md border border-line bg-fg/5 px-2 py-0.5 text-xs font-medium text-muted", className)}
      {...rest}
    >
      {children}
    </span>
  );
}
