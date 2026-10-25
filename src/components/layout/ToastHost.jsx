"use client";

import { Toast } from "@heroui/react/toast";

export default function ToastHost() {
  return <Toast.Provider placement="bottom end" />;
}
