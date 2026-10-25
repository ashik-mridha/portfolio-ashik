"use client";

import { TOAST_HOST_EVENT } from "@/lib/events";

// HeroUI's toast is loaded on first use so its bundle stays out of the initial JS.
let ready;
const load = () => {
  ready ??= import("@heroui/react/toast").then((m) => {
    window.dispatchEvent(new Event(TOAST_HOST_EVENT));
    return m.toast;
  });
  return ready;
};

export const notify = {
  success: (msg, opts) => load().then((t) => t.success(msg, opts)),
  danger: (msg, opts) => load().then((t) => t.danger(msg, opts)),
  info: (msg, opts) => load().then((t) => t.info(msg, opts)),
};
