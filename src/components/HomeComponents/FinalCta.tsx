"use client";

import { site, waMessages } from "@/lib/site";
import { MaskReveal, WhatsAppCta } from "@/components/motion/primitives";

export default function FinalCta() {
  return (
    <section className="canvas-night relative overflow-hidden py-24 text-white sm:py-32">
      <svg
        aria-hidden
        viewBox="0 0 400 350"
        className="pointer-events-none absolute -right-24 -top-10 h-[520px] w-[600px] text-white/[0.05]"
        fill="none"
        stroke="currentColor"
      >
        <path d="M200 10 L390 340 L10 340 Z" />
        <path d="M200 90 L330 315 L70 315 Z" />
      </svg>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hairline relative overflow-hidden rounded-[32px] bg-night-2/70 px-6 py-14 sm:px-14 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-signal/20 blur-[100px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
                <MaskReveal onView>Sua contabilidade,</MaskReveal>
                <MaskReveal onView delay={0.1}>
                  <span className="text-white/45">resolvida em uma conversa.</span>
                </MaskReveal>
              </h2>
              <p className="mt-6 max-w-lg text-white/65">
                Diagnóstico gratuito: analisamos regime, obrigações e custos da sua empresa e mostramos onde
                dá para melhorar.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <WhatsAppCta message={waMessages.diagnostico} variant="primary" className="px-7 py-4 text-[15px]">
                  Solicitar diagnóstico gratuito
                </WhatsAppCta>
                <WhatsAppCta message={waMessages.heroClient} variant="light" icon={false} className="px-7 py-4 text-[15px]">
                  Quero ser cliente
                </WhatsAppCta>
              </div>
            </div>

            <dl className="grid gap-5 border-t border-white/10 pt-8 text-sm lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-steel">WhatsApp</dt>
                <dd className="mt-1 font-mono text-white/90">{site.whatsapp[0].display}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-steel">Endereço</dt>
                <dd className="mt-1 text-white/80">
                  <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {site.address.full}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-steel">Horário</dt>
                <dd className="mt-1 text-white/80">{site.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
