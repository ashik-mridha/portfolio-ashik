"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const subscribe = () => () => {};

function useDhakaTime() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(t);
  }, []);
  if (!mounted) return "--:--";
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: site.timezone,
  }).format(now);
}

/** Pulsing availability dot + live Bangladesh local time. */
export function StatusBadge({ className = "" }) {
  const time = useDhakaTime();
  return (
    <div className={`glass inline-flex items-center gap-3 rounded-full py-1.5 pl-3 pr-4 text-xs font-medium ${className}`}>
      {site.available && (
        <span className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-500 motion-reduce:hidden" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-fg">Available for work</span>
        </span>
      )}
      {site.available && <span aria-hidden="true" className="h-3 w-px bg-line-strong" />}
      <span className="text-muted tabular-nums">
        <span className="sr-only">Local time in Bangladesh: </span>
        {time} <span className="text-subtle">BST (GMT+6)</span>
      </span>
    </div>
  );
}
