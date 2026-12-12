"use client";

import { useEffect, useState } from "react";

export interface DeviceCapabilities {
  supportsWebGL: boolean;
  isMobile: boolean;
  isTablet: boolean;
  dpr: number;
  ready: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    supportsWebGL: true,
    isMobile: false,
    isTablet: false,
    dpr: 1,
    ready: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    let supportsWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      supportsWebGL = Boolean(gl);
    } catch {
      supportsWebGL = false;
    }

    const updateViewport = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const maxDpr = isMobile ? 1.25 : 1.75;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      setCaps({
        supportsWebGL,
        isMobile,
        isTablet,
        dpr,
        ready: true,
      });
    };

    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  return caps;
}
