"use client";

import { useEffect, useState } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

/** Rotating typewriter. Server + reduced-motion render the first word in full. */
export function Typewriter({ words, className }) {
  const { reduce } = useMotionPrefs();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === word) delay = 1800;
    const t = setTimeout(() => {
      if (!deleting && text === word) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        return setIndex((i) => (i + 1) % words.length);
      }
      setText(deleting ? text.slice(0, -1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {reduce ? words[0] : text}
        {!reduce && <span className="ml-0.5 inline-block w-[2px] translate-y-[2px] animate-pulse bg-current">&nbsp;</span>}
      </span>
    </span>
  );
}
