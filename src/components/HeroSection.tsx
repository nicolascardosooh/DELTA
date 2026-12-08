"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FiscalHealthCard from "@/components/HomeComponents/FiscalHealthCard";
import { EASE, MaskReveal, WhatsAppCta } from "@/components/motion/primitives";
import { waMessages } from "@/lib/site";

/** Delta-mark geometry: nested triangles drawn in hairlines. */
function DeltaArchitecture() {
  const triangles = [
    { d: "M600 40 L1160 1000 L40 1000 Z", o: 0.36, delay: 0.1 },
    { d: "M600 220 L1000 900 L200 900 Z", o: 0.28, delay: 0.25 },
    { d: "M600 400 L840 800 L360 800 Z", o: 0.22, delay: 0.4 },
  ];
  return (
    <svg viewBox="0 0 1200 1040" fill="none" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="delta-hl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9ec0ff" className="arch-stop" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {triangles.map((t) => (
        <motion.path
          key={t.d}
          d={t.d}
          stroke="url(#delta-hl)"
          strokeOpacity={t.o}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, delay: t.delay, ease: EASE }}
        />
      ))}
      <motion.line
        x1="600"
        y1="40"
        x2="600"
        y2="1000"
        stroke="#ffffff"
        strokeOpacity="0.05"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.4, delay: 0.5, ease: EASE }}
      />
    </svg>
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const archY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section ref={ref} className="canvas-night relative overflow-hidden text-white">
      {/* Architectural depth */}
      <motion.div
        aria-hidden
        style={{ y: archY, scale: archScale }}
        className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_30%,transparent_75%)]"
      >
        <DeltaArchitecture />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-[18%] h-[420px] w-[420px] rounded-full bg-[#2e5cc4]/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-32 sm:px-6 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-28">
        {/* Left — conversion copy */}
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-7 flex flex-wrap items-center gap-2"
          >
            {["Atendimento Presencial e Digital", "Triunfo/RS"].map((b) => (
              <span
                key={b}
                className="hairline inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                {b}
              </span>
            ))}
          </motion.div>

          <h1 className="font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.4rem]">
            <MaskReveal delay={0.1}>Contabilidade que</MaskReveal>
            <MaskReveal delay={0.2}>
              <em className="hero-accent bg-gradient-to-r from-white via-[#c9dbff] to-[#7aa6ff] bg-clip-text pr-[0.08em] font-normal text-transparent">
                trabalha a favor
              </em>
            </MaskReveal>
            <MaskReveal delay={0.3}>do seu negócio.</MaskReveal>
          </h1>

          <MaskReveal as="div" delay={0.45} className="mt-7 max-w-xl">
            <p className="text-base leading-relaxed text-white/70 sm:text-lg">
              Para empresários de Triunfo e região: impostos em dia, regime tributário revisado e um
              contador que responde no WhatsApp — sem linguagem difícil e sem surpresa no fim do mês.
            </p>
          </MaskReveal>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <WhatsAppCta message={waMessages.hero} variant="primary" className="px-7 py-4 text-[15px]">
              Falar com um contador no WhatsApp
            </WhatsAppCta>
            <WhatsAppCta
              message={waMessages.heroClient}
              variant="ghost"
              icon={false}
              className="px-7 py-4 text-[15px]"
            >
              Quero ser cliente
            </WhatsAppCta>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6"
          >
            {[
              ["Resposta", "no mesmo dia útil"],
              ["Transição", "de contador assistida"],
              ["Proposta", "sem taxas escondidas"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-steel">{k}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-white/85">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right — live UI showcase */}
        <div className="relative mx-auto w-full max-w-[460px] lg:ml-auto">
          <FiscalHealthCard />
        </div>
      </div>
    </section>
  );
}
