"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function SessionChecker() {
  const { isSessionValid, logout } = useStore();

  useEffect(() => {
    if (!isSessionValid()) {
      logout();
    }
  }, [isSessionValid, logout]);

  return null;
}
