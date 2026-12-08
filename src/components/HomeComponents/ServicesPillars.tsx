"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { coreServices, site, waMessages } from "@/lib/site";
import { EASE, InView, SPRING, WhatsAppCta, useSpotlight } from "@/components/motion/primitives";

type Service = (typeof coreServices)[number];

/** Where each card starts before it "snaps" into the grid. */
const origins = [
  { x: -90, y: 70, r: -4 },
  { x: 60, y: 110, r: 3 },
  { x: -60, y: 140, r: -2 },
  { x: 90, y: 90, r: 4 },
];

const glyphs: Record<Service["id"], React.ReactNode> = {
  abertura: <path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />,
  consultiva: <path d="M4 19h16M7 16V11M12 16V7M17 16v-3" />,
  tributario: <path d="M12 3 21 19H3L12 3Zm0 6v5m0 3h.01" />,
  pessoal: <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6M3 20c0-3 2.5-5 5-5s5 2 5 5m3-5c2.5 0 5 2 5 5" />,
};

function AssemblingCard({
  service,
  index,
  progress,
  active,
  onSelect,
}: {
  service: Service;
  index: number;
  progress: MotionValue<number>;
  active: boolean;
  onSelect: () => void;
}) {
  const reduce = useReducedMotion();
  const o = origins[index];
  const start = index * 0.08;
  const range = [start, start + 0.6];
  const snap = { stiffness: 220, damping: 26, mass: 0.6 };
  const x = useSpring(useTransform(progress, range, [reduce ? 0 : o.x, 0]), snap);
  const y = useSpring(useTransform(progress, range, [reduce ? 0 : o.y, 0]), snap);
  const rotate = useSpring(useTransform(progress, range, [reduce ? 0 : o.r, 0]), snap);
  const opacity = useTransform(progress, [start, start + 0.35], [reduce ? 1 : 0, 1]);
  const spot = useSpotlight<HTMLButtonElement>();

  return (
    <motion.div style={{ x, y, rotate, opacity }} className="will-change-transform">
      <motion.button
        ref={spot.ref}
        onMouseMove={spot.onMouseMove}
        onClick={onSelect}
        whileTap={{ scale: 0.96 }}
        transition={SPRING}
        role="tab"
        aria-selected={active}
        className="hairline spotlight group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-night-2 p-6 text-left focus-visible:outline-2 focus-visible:outline-signal"
      >
        <span aria-hidden className="spotlight-glow pointer-events-none absolute inset-0" />
        {active && (
          <motion.span
            layoutId="service-active"
            transition={SPRING}
            className="absolute inset-0 rounded-3xl border border-signal/60 bg-signal/[0.07] shadow-[0_0_60px_-20px_rgba(79,140,255,0.7)]"
          />
        )}
        <span className="relative flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.05] service-glyph text-[#9ec0ff]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {glyphs[service.id]}
            </svg>
          </span>
          <span className="font-mono text-xs text-steel">{String(index + 1).padStart(2, "0")}</span>
        </span>
        <span className="relative mt-8 block text-[11px] uppercase tracking-[0.16em] text-steel">{service.kicker}</span>
        <span className="relative mt-2 block font-display text-xl font-semibold text-white">{service.title}</span>
        <span className="relative mt-3 block text-sm leading-relaxed text-white/60">{service.description}</span>
      </motion.button>
    </motion.div>
  );
}

export default function ServicesPillars() {
  const ref = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<Service["id"]>(coreServices[0].id);
  const active = coreServices.find((s) => s.id === activeId) ?? coreServices[0];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const others = site.services.map((s) => s.title);

  return (
    <section ref={ref} id="servicos" className="relative bg-night py-24 text-white sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(600px_300px_at_20%_0%,rgba(46,92,196,0.14),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <InView className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Serviços</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Quatro frentes. <span className="text-white/45">Um contador que conhece a sua empresa.</span>
            </h2>
          </InView>
          <InView delay={0.1}>
            <WhatsAppCta message={waMessages.diagnostico} variant="ghost">
              Solicitar diagnóstico gratuito
            </WhatsAppCta>
          </InView>
        </div>

        <LayoutGroup id="services">
          <div role="tablist" aria-label="Serviços principais" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreServices.map((s, i) => (
              <AssemblingCard
                key={s.id}
                service={s}
                index={i}
                progress={scrollYProgress}
                active={s.id === activeId}
                onSelect={() => setActiveId(s.id)}
              />
            ))}
          </div>
        </LayoutGroup>

        {/* Detail panel — fixed min height avoids shift between services */}
        <div className="hairline relative mt-4 overflow-hidden rounded-3xl bg-night-2/60 p-6 sm:p-8 lg:min-h-[184px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="grid gap-6 lg:grid-cols-[1fr_1.2fr_auto] lg:items-center"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-steel">Incluso em</p>
                <p className="mt-1 font-display text-2xl font-semibold">{active.title}</p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {active.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4, ease: EASE }}
                    className="flex items-start gap-2.5 text-sm text-white/75"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-signal" />
                    {p}
                  </motion.li>
                ))}
              </ul>
              <WhatsAppCta message={waMessages.service(active.wa)} variant="primary" className="whitespace-nowrap">
                Quero esse serviço
              </WhatsAppCta>
            </motion.div>
          </AnimatePresence>
        </div>

        <InView className="mt-12">
          <p className="text-xs uppercase tracking-[0.16em] text-steel">Também cuidamos de</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((t) => (
              <li key={t}>
                <WhatsAppCta
                  message={waMessages.service(t.toLowerCase())}
                  variant="ghost"
                  icon={false}
                  className="!px-4 !py-2 text-xs font-medium text-white/75"
                >
                  {t}
                </WhatsAppCta>
              </li>
            ))}
          </ul>
        </InView>
      </div>
    </section>
  );
}
