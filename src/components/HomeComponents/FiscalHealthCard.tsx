"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { waMessages } from "@/lib/site";
import { EASE, SPRING, WhatsAppCta, WhatsAppIcon, useSpotlight } from "@/components/motion/primitives";

const tabs = [
  { id: "agenda", label: "Calendário" },
  { id: "regime", label: "Regime" },
  { id: "chat", label: "Atendimento" },
] as const;
type TabId = (typeof tabs)[number]["id"];

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/* ---------- Simulação ilustrativa: serviços, Anexo III, sem folha ---------- */
const anexoIII = [
  { ate: 180_000, aliq: 0.06, pd: 0 },
  { ate: 360_000, aliq: 0.112, pd: 9_360 },
  { ate: 720_000, aliq: 0.135, pd: 17_640 },
  { ate: 1_800_000, aliq: 0.16, pd: 35_640 },
  { ate: 3_600_000, aliq: 0.21, pd: 125_640 },
  { ate: 4_800_000, aliq: 0.33, pd: 648_000 },
];

function simples(r: number) {
  const f = anexoIII.find((b) => r <= b.ate) ?? anexoIII[anexoIII.length - 1];
  const efetiva = (r * f.aliq - f.pd) / r;
  // Acima de R$ 3,6 mi o ISS é recolhido fora do DAS (estimado em 3%).
  return r * efetiva + (r > 3_600_000 ? r * 0.03 : 0);
}

function presumido(r: number) {
  const base = r * 0.32;
  const irpj = base * 0.15 + Math.max(0, base - 240_000) * 0.1;
  const csll = base * 0.09;
  const pisCofins = r * 0.0365;
  const iss = r * 0.03;
  return irpj + csll + pisCofins + iss;
}

/* ---------------------------------- Agenda --------------------------------- */
const obligations = [
  { name: "DAS — Simples Nacional", due: "dia 20" },
  { name: "DCTFWeb", due: "dia 15" },
  { name: "FGTS Digital", due: "dia 20" },
  { name: "Folha e pró-labore", due: "5º dia útil" },
];

function AgendaPanel({ month }: { month: string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-baseline justify-between">
        <p className="text-xs uppercase tracking-[0.16em] text-steel">Competência</p>
        <p className="font-mono text-xs capitalize text-white/80">{month}</p>
      </div>
      <ul className="space-y-2">
        {obligations.map((o, i) => (
          <motion.li
            key={o.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.5, ease: EASE }}
            className="flex items-center justify-between rounded-xl bg-white/[0.03] px-3.5 py-2.5"
          >
            <div className="flex items-center gap-3">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...SPRING, delay: 0.15 + 0.08 * i }}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300"
              >
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <motion.path
                    d="M3.5 8.5l3 3 6-7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, delay: 0.25 + 0.08 * i, ease: EASE }}
                  />
                </svg>
              </motion.span>
              <span className="text-sm text-white/90">{o.name}</span>
            </div>
            <span className="font-mono text-[11px] text-steel">{o.due}</span>
          </motion.li>
        ))}
      </ul>
      <div className="mt-auto pt-4">
        <WhatsAppCta message={waMessages.das} variant="ghost" className="w-full !py-2.5 text-xs">
          Quero meus impostos em dia
        </WhatsAppCta>
      </div>
    </div>
  );
}

/* ---------------------------------- Regime --------------------------------- */
function RegimePanel() {
  const [revenue, setRevenue] = useState(960_000);
  const rows = useMemo(() => {
    const s = simples(revenue);
    const p = presumido(revenue);
    return [
      { id: "simples", label: "Simples Nacional", value: s },
      { id: "presumido", label: "Lucro Presumido", value: p },
    ];
  }, [revenue]);
  const max = Math.max(...rows.map((r) => r.value));
  const best = rows[0].value <= rows[1].value ? rows[0] : rows[1];
  const savings = Math.abs(rows[0].value - rows[1].value);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-baseline justify-between">
        <label htmlFor="faturamento" className="text-xs uppercase tracking-[0.16em] text-steel">
          Faturamento anual
        </label>
        <span className="font-mono text-sm text-white tabular">{brl(revenue)}</span>
      </div>
      <input
        id="faturamento"
        type="range"
        min={120_000}
        max={4_800_000}
        step={60_000}
        value={revenue}
        onChange={(e) => setRevenue(Number(e.target.value))}
        className="w-full cursor-pointer accent-signal"
      />

      <LayoutGroup id="regime">
        <div className="mt-4 space-y-2.5">
          {rows.map((r) => {
            const isBest = r.id === best.id;
            return (
              <div key={r.id} className="relative rounded-xl bg-white/[0.03] px-3.5 py-3">
                {isBest && (
                  <motion.span
                    layoutId="regime-best"
                    transition={SPRING}
                    className="absolute inset-0 rounded-xl border border-emerald-400/40 bg-emerald-400/[0.06]"
                  />
                )}
                <div className="relative flex items-center justify-between text-sm">
                  <span className="text-white/90">{r.label}</span>
                  <span className="font-mono text-xs text-white/80 tabular">
                    {brl(r.value)}
                    <span className="text-steel"> · {((r.value / revenue) * 100).toFixed(1)}%</span>
                  </span>
                </div>
                <div className="relative mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className={`h-full origin-left rounded-full ${isBest ? "bg-emerald-400" : "bg-steel/60"}`}
                    animate={{ scaleX: r.value / max }}
                    transition={SPRING}
                    style={{ width: "100%" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </LayoutGroup>

      <p className="mt-3 text-xs text-white/70">
        Diferença estimada:{" "}
        <span className="font-mono text-emerald-300 tabular">{brl(savings)}/ano</span> a favor do{" "}
        {best.label}.
      </p>
      <p className="mt-1 text-[10px] leading-snug text-steel/80">
        Simulação ilustrativa para serviços (Anexo III), sem folha e ISS de 3%. Não substitui o diagnóstico.
      </p>
      <div className="mt-auto pt-3">
        <WhatsAppCta
          message={waMessages.regime(brl(revenue), best.label)}
          variant="ghost"
          className="w-full !py-2.5 text-xs"
        >
          Validar com um contador
        </WhatsAppCta>
      </div>
    </div>
  );
}

/* ----------------------------------- Chat ---------------------------------- */
function ChatPanel() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 3 : 0);

  useEffect(() => {
    if (reduce) {
      setStep(3);
      return;
    }
    const timers = [
      setTimeout(() => setStep(1), 350),
      setTimeout(() => setStep(2), 1200),
      setTimeout(() => setStep(3), 2600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  const bubble = {
    initial: { opacity: 0, y: 10, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: SPRING,
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-wa/15 text-wa">
          <WhatsAppIcon className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-night-2 bg-wa" />
        </span>
        <div className="leading-tight">
          <p className="text-sm text-white">Contador Delta</p>
          <p className="text-[11px] text-steel">online · responde em horário comercial</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {step >= 1 && (
          <motion.div {...bubble} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-signal/20 px-3.5 py-2 text-[13px] text-white/90">
            Faturei mais este ano. Vale mudar do Simples para o Presumido?
          </motion.div>
        )}
        {step === 2 && (
          <motion.div {...bubble} className="flex w-14 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-white/[0.06] px-3 py-3">
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="h-1.5 w-1.5 rounded-full bg-white/60"
                animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
              />
            ))}
          </motion.div>
        )}
        {step >= 3 && (
          <motion.div {...bubble} className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.06] px-3.5 py-2 text-[13px] leading-relaxed text-white/90">
            Depende da margem e da folha. Me envie o faturamento dos últimos 12 meses que eu simulo os dois
            regimes e te mostro a economia antes de janeiro.
          </motion.div>
        )}
      </div>

      <div className="mt-auto pt-3">
        <WhatsAppCta message={waMessages.advisory} variant="primary" className="w-full !py-2.5 text-xs">
          Fazer a minha pergunta
        </WhatsAppCta>
      </div>
    </div>
  );
}

/* ----------------------------------- Card ---------------------------------- */
export default function FiscalHealthCard() {
  const [tab, setTab] = useState<TabId>("agenda");
  const [month, setMonth] = useState("mês atual");
  const reduce = useReducedMotion();
  const spot = useSpotlight<HTMLDivElement>();

  // Month resolved on the client only, avoiding a hydration mismatch.
  useEffect(() => {
    setMonth(new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" }));
  }, []);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-5, 5]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    spot.onMouseMove(e);
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div className="[perspective:1400px]">
      <motion.div
        ref={spot.ref}
        onMouseMove={onMove}
        onMouseLeave={() => {
          px.set(0);
          py.set(0);
        }}
        style={{ rotateX, rotateY }}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.35, ease: EASE }}
        className="health-card hairline spotlight relative w-full overflow-hidden rounded-[28px] bg-night-2/80 p-5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-xl sm:p-6"
      >
        <div aria-hidden className="spotlight-glow pointer-events-none absolute inset-0" />

        {/* Header */}
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-steel">Painel do cliente · exemplo</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">Saúde fiscal e financeira</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            DAS / Impostos em dia
          </span>
        </div>

        {/* Tabs with shared-element pill */}
        <div role="tablist" aria-label="Painel" className="relative mt-5 grid grid-cols-3 rounded-full bg-white/[0.04] p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative rounded-full py-2 text-xs font-medium transition-colors duration-300 active:scale-[0.96] ${
                tab === t.id ? "text-night" : "text-white/70 hover:text-white"
              }`}
            >
              {tab === t.id && (
                <motion.span layoutId="health-tab" transition={SPRING} className="absolute inset-0 rounded-full bg-white" />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Fixed-height stage → zero layout shift between panels */}
        <div className="relative mt-5 h-[352px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              role="tabpanel"
              className="absolute inset-0"
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {tab === "agenda" && <AgendaPanel month={month} />}
              {tab === "regime" && <RegimePanel />}
              {tab === "chat" && <ChatPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
