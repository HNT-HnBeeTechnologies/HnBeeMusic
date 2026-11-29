"use client";

import { LayoutGroup, MotionConfig } from "framer-motion";
import { RegionProvider } from "@/context/RegionContext";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <RegionProvider>
      <MotionConfig reducedMotion="user">
        <LayoutGroup>{children}</LayoutGroup>
      </MotionConfig>
    </RegionProvider>
  );
}
