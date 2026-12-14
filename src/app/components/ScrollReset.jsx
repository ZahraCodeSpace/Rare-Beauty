"use client";

import { useEffect } from "react";

export default function ScrollReset() {
  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0];

    if (
      window.location.pathname === "/" &&
      navigation?.type === "reload"
    ) {
      window.scrollTo(0, 0);
    }
  }, []);

  return null;
}