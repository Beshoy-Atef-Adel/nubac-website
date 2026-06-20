"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";

export default function PageTracker() {
  const pathname = usePathname();
  const locale = useLocale();

  useEffect(() => {
    // Use sendBeacon for non-blocking fire-and-forget
    const data = JSON.stringify({ path: pathname, locale });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/analytics", data);
    } else {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
        keepalive: true,
      }).catch(() => {});
    }
  }, [pathname, locale]);

  return null;
}
