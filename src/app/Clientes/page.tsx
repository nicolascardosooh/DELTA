import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { InView, WhatsAppCta } from "@/components/motion/primitives";
import { waMessages } from "@/lib/site";

export const metadata: Metadata = { title: "Clientes" };

export default function ClientesPage() {
  const slots = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div className="theme-light min-h-screen bg-night text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Clientes"
          title="Empresas que caminham"
          accent="com a Delta."
          description="Logos e cases de clientes entram aqui em breve."
        >
          <WhatsAppCta message={waMessages.heroClient} variant="primary" className="px-7 py-4 text-[15px]">
            Quero ser cliente Delta
          </WhatsAppCta>
        </PageHero>
        <section className="bg-night py-24">
          <InView className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="hairline grid grid-cols-2 overflow-hidden rounded-3xl sm:grid-cols-4">
              {slots.map((i) => (
                <div
                  key={i}
                  className="flex aspect-[5/3] items-center justify-center border-b border-r border-white/[0.06] bg-night-2"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-white/20">EM BREVE</span>
                </div>
              ))}
            </div>
          </InView>
        </section>
      </main>
      <Footer />
    </div>
  );
}
