"use client";

import { motion } from "framer-motion";
import { EASE, MaskReveal } from "@/components/motion/primitives";

/** Inner-page hero: night canvas, Delta hairline geometry, masked headline reveal. */
export default function PageHero({
  eyebrow,
  title,
  accent,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Optional second line, rendered in Fraunces italic. */
  accent?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="canvas-night relative overflow-hidden border-b border-white/[0.06] pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <svg
        aria-hidden
        viewBox="0 0 600 520"
        fill="none"
        className="pointer-events-none absolute -right-28 -top-6 h-[560px] w-[650px] [mask-image:radial-gradient(ellipse_at_60%_40%,#000_35%,transparent_75%)]"
      >
        {["M300 10 L590 510 L10 510 Z", "M300 130 L500 470 L100 470 Z", "M300 250 L410 430 L190 430 Z"].map(
          (d, i) => (
            <motion.path
              key={d}
              d={d}
              stroke="#9ec0ff"
              strokeOpacity={0.22 - i * 0.05}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.1 + i * 0.15, ease: EASE }}
            />
          ),
        )}
      </svg>
      <div aria-hidden className="pointer-events-none absolute right-[12%] top-[10%] h-72 w-72 rounded-full bg-[#2e5cc4]/25 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="hairline inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          {eyebrow}
        </motion.p>
        <h1 className="mt-7 max-w-4xl font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          <MaskReveal delay={0.1}>{title}</MaskReveal>
          {accent && (
            <MaskReveal delay={0.2}>
              <em className="font-normal text-white/55">{accent}</em>
            </MaskReveal>
          )}
        </h1>
        {description && (
          <MaskReveal as="div" delay={0.35} className="mt-7 max-w-xl">
            <p className="text-base leading-relaxed text-white/65 sm:text-lg">{description}</p>
          </MaskReveal>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
