"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SpotlightCard from "@/components/SpotlightCard";
import { InView } from "@/components/motion/primitives";
import { whatsappWithText } from "@/lib/site";

const benefits = [
  {
    title: "Plano de carreira",
    description: "Desenvolvimento profissional e oportunidades de crescimento.",
  },
  {
    title: "Educação continuada",
    description: "Incentivo a certificações e atualização técnica.",
  },
  {
    title: "Ambiente colaborativo",
    description: "Cultura focada em equipe, ética e qualidade.",
  },
  {
    title: "Atendimento presencial e online",
    description: "Rotina flexível alinhada às necessidades da operação.",
  },
];

export default function TrabalhePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `*Currículo — Delta*`,
      ``,
      `Nome: ${formData.name}`,
      `E-mail: ${formData.email}`,
      `Telefone: ${formData.phone}`,
      `Área: ${formData.area || "—"}`,
      formData.message ? `\n${formData.message}` : "",
      `\n(Envio o currículo em seguida neste chat.)`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappWithText(text), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div className="theme-light min-h-screen bg-night text-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Carreiras"
          title="Trabalhe conosco"
          accent="e cresça com a Delta."
          description="Faça parte de uma equipe que valoriza ética, qualidade e desenvolvimento contínuo."
        />

        <section className="bg-night py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b, i) => (
                <SpotlightCard key={b.title} index={i}>
                  <span className="font-mono text-xs text-steel">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-xl font-medium">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{b.description}</p>
                </SpotlightCard>
              ))}
            </div>

            <div className="mt-24 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <InView>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-signal">Candidatura</p>
                <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
                  Envie seu currículo.
                </h2>
                <p className="mt-5 max-w-md text-white/60">
                  Preencha o formulário. A mensagem abre no WhatsApp da Delta — envie o currículo em seguida no
                  chat.
                </p>
                {submitted && (
                  <p className="mt-6 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                    Abrindo o WhatsApp… Envie o currículo na conversa.
                  </p>
                )}
              </InView>

              <InView delay={0.1}>
                <form onSubmit={handleSubmit} className="hairline space-y-5 rounded-3xl bg-night-2 p-6 sm:p-8">
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-steel">Nome</span>
                    <input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="field-dark"
                    />
                  </label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-steel">E-mail</span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="field-dark"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-steel">Telefone</span>
                      <input
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="field-dark"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-steel">Área de interesse</span>
                    <input
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="field-dark"
                      placeholder="Ex.: Contabilidade, Fiscal, DP"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-steel">Mensagem</span>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="field-dark resize-y"
                    />
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0e7a3d] py-3.5 text-sm font-semibold text-[#fff] transition hover:bg-[#0b6633] active:scale-[0.96]"
                  >
                    Continuar pelo WhatsApp
                  </button>
                </form>
              </InView>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
