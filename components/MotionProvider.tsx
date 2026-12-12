"use client";

import { MotionConfig } from "framer-motion";

/**
 * Honour the OS "reduce motion" setting for every framer-motion animation:
 * transform and layout animations are skipped, opacity fades still run.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
