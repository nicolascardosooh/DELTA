import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SpotlightCard from "@/components/SpotlightCard";
import { WhatsAppCta } from "@/components/motion/primitives";
import { waMessages } from "@/lib/site";

export const metadata: Metadata = { title: "Blog" };

const topics = ["Tributário", "Departamento Pessoal", "Gestão financeira"];

export default function BlogPage() {
  return (
    <div className="theme-light min-h-screen bg-night text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Blog"
          title="Conteúdo útil"
          accent="para quem decide."
          description="Artigos e avisos sobre impostos, folha e gestão entram aqui em breve."
        />
        <section className="bg-night py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 md:grid-cols-3">
              {topics.map((t, i) => (
                <SpotlightCard key={t} index={i}>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-steel">{t}</p>
                  <h2 className="mt-6 font-display text-2xl font-medium text-white/40">Em breve</h2>
                  <p className="mt-2 text-sm text-white/40">Primeiros artigos em preparação.</p>
                </SpotlightCard>
              ))}
            </div>
            <WhatsAppCta message={waMessages.fab} variant="ghost" className="mt-12">
              Tem uma dúvida? Pergunte a um contador
            </WhatsAppCta>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
