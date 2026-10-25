"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { FiMaximize2, FiX } from "react-icons/fi";

/** Screenshot that opens full-size in an accessible modal. */
export function ImageLightbox({ image, alt, priority = false }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge screenshot: ${alt}`}
        className="glass gradient-border group relative block w-full overflow-hidden rounded-2xl"
        data-cursor
      >
        <Image
          src={image}
          alt={alt}
          placeholder="blur"
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <FiMaximize2 /> Enlarge
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[85] grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              aria-label="Close enlarged screenshot"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <FiX size={20} />
            </button>
            <m.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} className="max-h-full max-w-6xl">
              <Image src={image} alt={alt} sizes="100vw" className="max-h-[88vh] w-auto rounded-xl object-contain" />
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
