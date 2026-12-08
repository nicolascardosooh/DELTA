"use client";

import { MotionConfig } from "framer-motion";

/** reducedMotion="user": Framer drops transform animations when the OS asks for reduced motion. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
