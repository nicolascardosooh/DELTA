"use client";

import { motion } from "framer-motion";
import { EASE, useSpotlight } from "@/components/motion/primitives";

/** Hairline card with cursor-tracking spotlight border; rises into view with a stagger. */
export default function SpotlightCard({
  children,
  index = 0,
  className = "",
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
}) {
  const spot = useSpotlight<HTMLDivElement>();
  return (
    <motion.div
      ref={spot.ref}
      onMouseMove={spot.onMouseMove}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: EASE }}
      className={`hairline spotlight relative overflow-hidden rounded-3xl bg-night-2 p-6 sm:p-7 ${className}`}
    >
      <span aria-hidden className="spotlight-glow pointer-events-none absolute inset-0" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
