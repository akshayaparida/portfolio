import { defaultCache } from "@serwist/next/worker";
import type { PrecacheEntry, SerwistGlobalConfig } from "serwist";
import { Serwist } from "serwist";

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: WorkerGlobalScope & typeof globalThis;

// Never intercept PDF range requests or stream responses through the service worker
self.addEventListener("fetch", (event) => {
  try {
    const fetchEvent = event as Event & { request?: Request };
    if (!fetchEvent.request) return;
    const url = new URL(fetchEvent.request.url);
    if (url.pathname.toLowerCase().endsWith(".pdf")) {
      fetchEvent.stopImmediatePropagation();
    }
  } catch {
    // Ignore malformed URLs
  }
});

const precacheEntries = (self.__SW_MANIFEST ?? []).filter((entry) => {
  const url = typeof entry === "string" ? entry : entry.url;
  return !url.toLowerCase().endsWith(".pdf");
});

const serwist = new Serwist({
  precacheEntries,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: defaultCache,
});

serwist.addEventListeners();
