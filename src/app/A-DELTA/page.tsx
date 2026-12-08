import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SpotlightCard from "@/components/SpotlightCard";
import JourneySection from "@/components/HomeComponents/JourneySection";
import FinalCta from "@/components/HomeComponents/FinalCta";
import { InView, WhatsAppCta } from "@/components/motion/primitives";
import { site, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "A Delta",
  description: `Conheça a ${site.fullName}, escritório de contabilidade em Triunfo/RS.`,
};

export default function ADeltaPage() {
  return (
    <div className="theme-light min-h-screen bg-night text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="A Delta · Triunfo/RS"
          title="Precisão nos números."
          accent="Proximidade nas pessoas."
          description={site.tagline}
        >
          <WhatsAppCta message={waMessages.heroClient} variant="primary" className="px-7 py-4 text-[15px]">
            Quero ser cliente
          </WhatsAppCta>
        </PageHero>

        <section className="bg-night py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20 lg:px-8">
            <InView>
              <div className="hairline relative flex aspect-square items-center justify-center overflow-hidden rounded-[32px] bg-night-2">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(79,140,255,0.22),transparent)]" />
                <Image
                  src="/images/logodelta.png"
                  alt={site.fullName}
                  width={240}
                  height={240}
                  className="relative h-40 w-40 rounded-3xl object-contain shadow-[0_30px_80px_-20px_rgba(30,68,147,0.9)] sm:h-52 sm:w-52"
                />
                <p className="absolute bottom-6 left-6 font-mono text-[11px] text-steel">
                  CNPJ {site.cnpj}
                </p>
              </div>
            </InView>
            <InView delay={0.1}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Quem somos</p>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
                Próximos o suficiente para entender o seu negócio.
              </h2>
              <p className="mt-6 text-white/65 sm:text-lg">
                A {site.fullName} une rotina contábil bem feita e orientação clara. Atendemos presencialmente
                em Triunfo/RS e região e de forma digital em todo o Brasil.
              </p>
              <blockquote className="mt-8 border-l border-signal/60 pl-5 font-display text-xl italic leading-relaxed text-white/85">
                Números bem cuidados liberam tempo e clareza. Nosso papel é ser o suporte contábil que permite à
                sua empresa crescer com pé no chão.
              </blockquote>
            </InView>
          </div>
        </section>

        <section className="bg-night pb-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <InView className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Nossa essência</p>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
                O que guia o nosso trabalho.
              </h2>
            </InView>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {site.essence.map((e, i) => (
                <SpotlightCard key={e.title} index={i}>
                  <span className="font-mono text-xs text-steel">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 font-display text-2xl font-medium">{e.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{e.description}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <JourneySection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
