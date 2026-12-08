"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { faq, waMessages } from "@/lib/site";
import { EASE, InView, SPRING, WhatsAppCta } from "@/components/motion/primitives";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-night py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <InView>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Perguntas frequentes</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Antes de você perguntar.
          </h2>
          <p className="mt-5 max-w-sm text-white/60">
            Não encontrou a sua dúvida? Um contador responde no WhatsApp.
          </p>
        </InView>

        <LayoutGroup id="faq">
          <ul className="space-y-2">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="hairline relative overflow-hidden rounded-2xl bg-white/[0.02]">
                  {isOpen && (
                    <motion.span
                      layoutId="faq-active"
                      transition={SPRING}
                      className="absolute inset-0 rounded-2xl bg-white/[0.05]"
                    >
                      <span className="absolute bottom-4 left-0 top-4 w-[2px] rounded-full bg-signal" />
                    </motion.span>
                  )}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="relative flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-transform active:scale-[0.99]"
                  >
                    <span className="font-display text-base font-medium sm:text-lg">{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={SPRING}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70"
                    >
                      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 1v10M1 6h10" />
                      </svg>
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="relative overflow-hidden"
                      >
                        <div className="px-6 pb-6">
                          <p className="max-w-2xl text-sm leading-relaxed text-white/65">{item.a}</p>
                          <WhatsAppCta
                            message={waMessages.faq(item.q)}
                            variant="ghost"
                            className="mt-5 !px-4 !py-2 text-xs"
                          >
                            Perguntar sobre o meu caso
                          </WhatsAppCta>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
