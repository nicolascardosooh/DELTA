import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import GoogleMaps from "@/components/GoogleMaps";
import PageHero from "@/components/PageHero";
import { InView, WhatsAppCta } from "@/components/motion/primitives";
import { site, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale com a ${site.fullName} pelo WhatsApp ou formulário.`,
};

export default function ContatoPage() {
  return (
    <div className="theme-light min-h-screen bg-night text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Contato"
          title="Vamos conversar"
          accent="sobre a sua empresa."
          description="O caminho mais rápido é o WhatsApp. Se preferir, deixe seus dados no formulário e retornamos com uma proposta objetiva."
        >
          <WhatsAppCta message={waMessages.hero} variant="primary" className="px-7 py-4 text-[15px]">
            Falar com um contador no WhatsApp
          </WhatsAppCta>
        </PageHero>

        <section className="bg-night py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
            <InView>
              <LeadForm
                title="Quero ser cliente"
                subtitle="Dados essenciais da empresa. A solicitação é enviada por e-mail automaticamente."
              />
            </InView>

            <InView delay={0.1} className="space-y-4">
              <div className="hairline rounded-3xl bg-night-2 p-6 sm:p-8">
                <dl className="space-y-6 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-steel">WhatsApp</dt>
                    <dd className="mt-1.5 space-y-1">
                      {site.whatsapp.map((w) => (
                        <a
                          key={w.href}
                          href={w.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block font-mono text-lg text-white hover:text-wa"
                        >
                          {w.display}
                        </a>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-steel">Endereço</dt>
                    <dd className="mt-1.5 text-white/80">
                      <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                        {site.address.full}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-steel">Horário</dt>
                    <dd className="mt-1.5 text-white/80">{site.hours}</dd>
                  </div>
                </dl>
              </div>
              <GoogleMaps heightClass="h-72" />
            </InView>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
