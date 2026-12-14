"use client";

import { useSyncExternalStore } from "react";

import { isProductionAnalyticsHost } from "@/lib/analytics/production-host";

function subscribe() {
  return () => {};
}

/** SSR and the first client render stay in agreement: tags are absent. */
function getServerSnapshot() {
  return false;
}

function getSnapshot() {
  if (process.env.NODE_ENV !== "production" || typeof window === "undefined") {
    return false;
  }

  return isProductionAnalyticsHost(window.location.hostname);
}

/**
 * True only in a production build served from aurove.xyz or www.aurove.xyz.
 * Reading the hostname during render would disagree with the server HTML.
 * The server snapshot stays false; after hydration React re-reads the client
 * snapshot and the tags mount only on the allowlisted hosts.
 */
export function useProductionAnalyticsHost(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
