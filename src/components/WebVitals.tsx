"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      parameters: Record<string, string | number | boolean>,
    ) => void;
  }
}

export default function WebVitals() {
  useEffect(() => {
    if (!window.gtag) return;

    const sendMetric = (name: string, value: number) => {
      window.gtag?.("event", name, {
        value: Math.round(value),
        event_category: "Web Vitals",
        non_interaction: true,
      });
    };

    if ("PerformanceObserver" in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const entry = entries.at(-1);
          if (entry) sendMetric("LCP", entry.startTime);
        });
        lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });

        let clsValue = 0;
        const clsObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const layoutShift = entry as PerformanceEntry & {
              hadRecentInput?: boolean;
              value?: number;
            };
            if (!layoutShift.hadRecentInput) {
              clsValue += layoutShift.value ?? 0;
              sendMetric("CLS", clsValue * 1000);
            }
          }
        });
        clsObserver.observe({ type: "layout-shift", buffered: true });

        const inpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const entry = entries.at(-1) as PerformanceEntry & {
            duration?: number;
          };
          if (entry) sendMetric("INP", entry.duration ?? entry.startTime);
        });
        inpObserver.observe({ type: "event", buffered: true });
      } catch {
        // Unsupported Web Vitals metrics are omitted silently.
      }
    }
  }, []);

  return null;
}
