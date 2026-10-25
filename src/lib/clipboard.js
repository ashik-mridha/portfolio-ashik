"use client";

import { notify } from "@/lib/toast";

/** Copies text and shows a toast. Falls back to a hidden textarea. */
export async function copyText(text, label = "Copied") {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    notify.success(label, { description: text });
    return true;
  } catch {
    notify.danger("Couldn't copy", { description: "Please copy it manually." });
    return false;
  }
}
