"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import { whatsappWithText } from "@/lib/site";

/** transitions.dev-style expo-out curve. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const SPRING = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;
export const SOFT_SPRING = { type: "spring", stiffness: 140, damping: 24, mass: 0.9 } as const;

/**
 * Masked upward reveal. Content keeps its box from the first paint
 * (only transform/opacity animate), so there is no layout shift.
 */
export function MaskReveal({
  children,
  delay = 0,
  className = "",
  as = "span",
  onView = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "span" | "div";
  /** Reveal when scrolled into view instead of on mount. */
  onView?: boolean;
}) {
  const Wrapper = as;
  const Inner = as === "div" ? motion.div : motion.span;
  const shown = { y: "0%", opacity: 1 };
  return (
    <Wrapper className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <Inner
        className="block will-change-transform"
        initial={{ y: "105%", opacity: 0 }}
        {...(onView
          ? { whileInView: shown, viewport: { once: true, margin: "-40px" } }
          : { animate: shown })}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </Inner>
    </Wrapper>
  );
}

/** Fade + rise when scrolled into view. */
export function InView({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type WaVariant = "primary" | "ghost" | "light";

const waStyles: Record<WaVariant, string> = {
  primary:
    "bg-[#0e7a3d] text-[#fff] shadow-[0_10px_30px_-10px_rgba(14,122,61,0.6)] hover:bg-[#0b6633]",
  ghost:
    "hairline bg-white/[0.04] text-white hover:bg-white/[0.08]",
  light: "bg-white text-night hover:bg-white/90",
};

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.56.94.95-3.48-.23-.36a9.42 9.42 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.65l6.04-1.58a11.35 11.35 0 0 0 5.43 1.38h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04" />
    </svg>
  );
}

/** Every conversion CTA: opens WhatsApp with a contextual message, tactile press. */
export function WhatsAppCta({
  message,
  children,
  variant = "primary",
  className = "",
  icon = true,
  ...rest
}: {
  message: string;
  children: React.ReactNode;
  variant?: WaVariant;
  className?: string;
  icon?: boolean;
} & Omit<HTMLMotionProps<"a">, "href" | "children">) {
  return (
    <motion.a
      href={whatsappWithText(message)}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={SPRING}
      className={`inline-flex select-none items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${waStyles[variant]} ${className}`}
      {...rest}
    >
      {icon && <WhatsAppIcon />}
      {children}
    </motion.a>
  );
}

/** Animated tabular counter, starts when visible. */
export function Counter({
  to,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className={`tabular ${className}`}>
      {prefix}
      {value.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}

/** Sets --mx/--my for the .spotlight border + glow. */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onMouseMove = (e: React.MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return { ref, onMouseMove };
}
