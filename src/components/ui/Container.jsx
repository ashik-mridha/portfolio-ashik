import { cn } from "@/lib/utils";

export function Container({ as: Tag = "div", className, children, ...rest }) {
  return (
    <Tag className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)} {...rest}>
      {children}
    </Tag>
  );
}

/** Page section wrapper: consistent vertical rhythm + scroll anchor. */
export function Section({ id, className, children, ...rest }) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28", className)} {...rest}>
      {children}
    </section>
  );
}
