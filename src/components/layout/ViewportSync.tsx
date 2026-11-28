"use client";

import { useEffect } from "react";

type ViewportMode = "fold-narrow" | "mobile" | "tablet-fold" | "desktop";

function getViewportMode(width: number): ViewportMode {
  if (width < 360) return "fold-narrow";
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet-fold";
  return "desktop";
}

export function ViewportSync() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    let rafId = 0;

    const applyViewportMetrics = () => {
      rafId = 0;
      const vv = window.visualViewport;
      const layoutWidth = Math.round(window.innerWidth || vv?.width || 0);
      const visualWidth = Math.round(vv?.width || window.innerWidth || 0);
      const height = Math.round(vv?.height || window.innerHeight || 0);
      const root = document.documentElement;

      if (height > 0) {
        root.style.setProperty("--hnbee-vh", `${height}px`);
      }
      if (visualWidth > 0) {
        root.style.setProperty("--hnbee-vw", `${visualWidth}px`);
      }
      if (layoutWidth > 0) {
        root.dataset.viewportMode = getViewportMode(layoutWidth);
      }

      root.dataset.orientation = layoutWidth > height ? "landscape" : "portrait";

      const isDualScreen =
        typeof window.matchMedia === "function" &&
        (window.matchMedia("(horizontal-viewport-segments: 2)").matches ||
          window.matchMedia("(vertical-viewport-segments: 2)").matches);

      if (isDualScreen) {
        root.dataset.dualScreen = "true";
      } else {
        delete root.dataset.dualScreen;
      }
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applyViewportMetrics);
    };

    applyViewportMetrics();

    window.addEventListener("resize", scheduleSync, { passive: true });
    window.addEventListener("orientationchange", scheduleSync, {
      passive: true,
    });

    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener("resize", scheduleSync, { passive: true });
      vv.addEventListener("scroll", scheduleSync, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("orientationchange", scheduleSync);
      if (vv) {
        vv.removeEventListener("resize", scheduleSync);
        vv.removeEventListener("scroll", scheduleSync);
      }
    };
  }, []);

  return null;
}
