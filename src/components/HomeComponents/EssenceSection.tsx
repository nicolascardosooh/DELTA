"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export default function EssenceSection() {
  return (
    <section className="relative overflow-hidden bg-azul-delta-dark py-24 text-white sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 font-display text-[40vw] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)]"
      >
        Δ
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              index="03"
              eyebrow="A Delta"
              title="Próximos o suficiente para entender o seu negócio"
              light
            />
            <blockquote className="mt-10 max-w-xl border-l border-white/30 pl-5 text-lg leading-relaxed text-white/90 sm:text-xl">
              Números bem cuidados liberam tempo e clareza. Nosso papel é ser o suporte contábil
              que permite à sua empresa crescer com pé no chão.
            </blockquote>
            <p className="mt-6 font-mono text-xs tracking-wide text-white/55">
              {site.fullName} · Triunfo / RS
            </p>
          </div>

          <div>
            {site.essence.map((item, i) => (
              <div key={item.title} className="relative py-7">
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left bg-white/20"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                />
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
              </div>
            ))}
            <motion.span
              aria-hidden
              className="block h-px origin-left bg-white/20"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
