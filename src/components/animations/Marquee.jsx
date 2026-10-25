/** Infinite CSS marquee (transform-only). Content is duplicated for a seamless loop. */
export function Marquee({ children, className = "" }) {
  return (
    <div
      className={`group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] ${className}`}
    >
      <div className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        <div className="flex shrink-0 gap-4">{children}</div>
        <div className="flex shrink-0 gap-4" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
