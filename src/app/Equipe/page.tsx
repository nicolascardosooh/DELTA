import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SpotlightCard from "@/components/SpotlightCard";

export const metadata: Metadata = { title: "Equipe" };

export default function EquipePage() {
  const slots = Array.from({ length: 3 }, (_, i) => i);

  return (
    <div className="theme-light min-h-screen bg-night text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Equipe"
          title="Pessoas por trás"
          accent="dos números."
          description="Fotos e nomes da equipe entram aqui em breve."
        />
        <section className="bg-night py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {slots.map((i) => (
                <SpotlightCard key={i} index={i} className="!p-0">
                  <div className="relative aspect-[4/3] bg-white/[0.03]">
                    {i === 0 && (
                      <Image src="/images/equipe1.png" alt="Equipe Delta" fill className="object-cover" sizes="33vw" />
                    )}
                  </div>
                  <div className="border-t border-white/[0.06] px-6 py-5">
                    <p className="font-display text-lg font-medium text-white/40">Em breve</p>
                    <p className="text-xs text-steel">Equipe Delta</p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
            <Link
              href="/Trabalhe-Conosco"
              className="hairline mt-12 inline-flex rounded-full bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.08] active:scale-[0.96]"
            >
              Trabalhe conosco
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
