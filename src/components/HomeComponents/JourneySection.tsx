"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { site, waMessages } from "@/lib/site";
import { Counter, InView, WhatsAppCta } from "@/components/motion/primitives";

const stats = [
  { to: site.services.length, suffix: "", label: "frentes de serviço contábil, fiscal e societário" },
  { to: 3, suffix: "", label: "regimes comparados antes de qualquer recomendação" },
  { to: 20, prefix: "dia ", suffix: "", label: "vencimento do DAS monitorado todos os meses" },
  { to: 100, suffix: "%", label: "do atendimento disponível também no digital" },
];

function Stat({
  s,
  i,
  progress,
}: {
  s: (typeof stats)[number];
  i: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const start = i * 0.07;
  const y = useSpring(useTransform(progress, [start, start + 0.5], [reduce ? 0 : 60, 0]), {
    stiffness: 200,
    damping: 26,
  });
  const opacity = useTransform(progress, [start, start + 0.35], [reduce ? 1 : 0, 1]);
  return (
    <motion.div style={{ y, opacity }} className="border-t border-white/10 pt-6">
      <p className="font-display text-5xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
        <Counter to={s.to} prefix={"prefix" in s ? s.prefix : ""} suffix={s.suffix} />
      </p>
      <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/55">{s.label}</p>
    </motion.div>
  );
}

export default function JourneySection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress: statsProgress } = useScroll({ target: statsRef, offset: ["start end", "start 40%"] });
  const { scrollYProgress: stepsProgress } = useScroll({ target: stepsRef, offset: ["start 80%", "end 55%"] });
  const line = useSpring(stepsProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="canvas-night relative overflow-hidden py-24 text-white sm:py-32">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Regional authority */}
        <InView className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Triunfo/RS e região</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Escritório local, rotina de alto padrão.
          </h2>
        </InView>
        <div ref={statsRef} className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Stat key={s.label} s={s} i={i} progress={statsProgress} />
          ))}
        </div>

        {/* Switching journey */}
        <div className="mt-28 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <InView>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Troca de contador</p>
            <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Trocar de contador é mais simples do que parece.
            </h3>
            <p className="mt-5 max-w-md text-white/60">
              Você não precisa falar com o escritório anterior. Nós pedimos os documentos, conferimos
              pendências e assumimos sem interromper a sua operação.
            </p>
            <WhatsAppCta message={waMessages.trocar} variant="primary" className="mt-8">
              Trocar de contador sem burocracia
            </WhatsAppCta>
          </InView>

          <ol ref={stepsRef} className="relative space-y-4 pl-10">
            <span aria-hidden className="absolute bottom-4 left-[15px] top-4 w-px bg-white/10" />
            <motion.span
              aria-hidden
              style={{ scaleY: line }}
              className="absolute bottom-4 left-[15px] top-4 w-px origin-top bg-gradient-to-b from-signal to-emerald-400"
            />
            {site.journey.map((step, i) => (
              <InView key={step.step} delay={i * 0.08} className="relative">
                <span className="absolute -left-10 top-6 flex h-[31px] w-[31px] items-center justify-center rounded-full border border-white/15 bg-night font-mono text-[11px] text-white/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="hairline rounded-2xl bg-white/[0.03] p-6">
                  <h4 className="font-display text-lg font-semibold">{step.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{step.description}</p>
                </div>
              </InView>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
