import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SpotlightCard from "@/components/SpotlightCard";
import ServicesPillars from "@/components/HomeComponents/ServicesPillars";
import FaqSection from "@/components/HomeComponents/FaqSection";
import FinalCta from "@/components/HomeComponents/FinalCta";
import { InView, WhatsAppCta } from "@/components/motion/primitives";
import { site, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Serviços",
  description: "Abertura de empresa, contabilidade consultiva, planejamento tributário, departamento pessoal e mais.",
};

export default function ServicosPage() {
  return (
    <div className="theme-light min-h-screen bg-night text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Serviços"
          title="Tudo o que a sua empresa"
          accent="precisa de um contador."
          description="Contabilidade, fiscal, folha, abertura e planejamento tributário — para empresas e pessoas físicas de Triunfo/RS e de todo o Brasil."
        >
          <WhatsAppCta message={waMessages.diagnostico} variant="primary" className="px-7 py-4 text-[15px]">
            Solicitar diagnóstico gratuito
          </WhatsAppCta>
        </PageHero>

        <ServicesPillars />

        <section className="bg-night pb-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <InView className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Para quem</p>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
                Empresas e pessoas físicas.
              </h2>
            </InView>
            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              {site.specialties.map((s, i) => (
                <SpotlightCard key={s.title} index={i} className="sm:p-10">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-steel">Especialidade</p>
                  <h3 className="mt-3 font-display text-3xl font-medium">{s.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">{s.description}</p>
                  <WhatsAppCta message={waMessages.service(s.title.toLowerCase())} variant="ghost" className="mt-8">
                    Falar sobre o meu caso
                  </WhatsAppCta>
                </SpotlightCard>
              ))}
            </div>

            <InView className="mt-24 max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Catálogo completo</p>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
                Serviço a serviço.
              </h2>
            </InView>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {site.services.map((s, i) => (
                <SpotlightCard key={s.title} index={i} className="flex flex-col">
                  <span className="font-mono text-xs text-steel">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-2xl font-medium">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{s.description}</p>
                  <WhatsAppCta
                    message={waMessages.service(s.title.toLowerCase())}
                    variant="ghost"
                    className="mt-6 !px-4 !py-2 text-xs"
                  >
                    Quero esse serviço
                  </WhatsAppCta>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
