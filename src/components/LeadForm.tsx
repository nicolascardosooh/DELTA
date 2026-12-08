"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type LeadFormProps = {
  title?: string;
  subtitle?: string;
};

const empty = {
  name: "",
  company: "",
  cnpj: "",
  email: "",
  phone: "",
  regime: "",
  employees: "",
  message: "",
};

export default function LeadForm({
  title = "Solicitar orçamento",
  subtitle = "Dois passos. A solicitação segue por e-mail.",
}: LeadFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(empty);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!form.name.trim() || !form.company.trim() || !form.phone.trim() || !form.email.trim()) {
        setError("Preencha nome, empresa, WhatsApp e e-mail.");
        return;
      }
      setError("");
      setStep(2);
      return;
    }

    setError("");
    setSubmitted(false);
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Não foi possível enviar. Tente novamente.");
        setLoading(false);
        return;
      }
      setSubmitted(true);
      setForm(empty);
      setStep(1);
    } catch {
      setError("Não foi possível enviar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const field = "field-dark";

  return (
    <div className="hairline relative rounded-3xl bg-night-2 p-6 sm:p-8 lg:p-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-medium text-white">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{subtitle}</p>
        </div>
        <p className="font-mono text-xs text-steel">
          {String(step).padStart(2, "0")} / 02
        </p>
      </div>
      <div className="mt-6 h-px overflow-hidden rounded-full bg-white/10">
        <div
          className="h-px origin-left bg-gradient-to-r from-signal to-emerald-400 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `scaleX(${step === 1 ? 0.5 : 1})` }}
        />
      </div>
      {submitted && (
        <p className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
          Solicitação enviada com sucesso. Em breve entraremos em contato.
        </p>
      )}
      {error && (
        <p className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}
      <form onSubmit={onSubmit} className="mt-8">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-white/80">
                  Nome completo *
                  <input
                    required
                    placeholder="Seu nome"
                    className={field}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>
                <label className="block text-sm font-medium text-white/80">
                  Empresa *
                  <input
                    required
                    placeholder="Nome da empresa"
                    className={field}
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-white/80">
                  WhatsApp *
                  <input
                    required
                    placeholder="(51) 90000-0000"
                    className={field}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <label className="block text-sm font-medium text-white/80">
                  E-mail *
                  <input
                    required
                    type="email"
                    placeholder="seu@email.com"
                    className={field}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-white py-3.5 text-sm font-semibold text-night transition hover:bg-white/90 active:scale-[0.96]"
              >
                Continuar
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-white/80">
                  Forma de tributação
                  <select
                    className={field}
                    value={form.regime}
                    onChange={(e) => setForm({ ...form, regime: e.target.value })}
                  >
                    <option value="">Selecione</option>
                    <option value="MEI">MEI</option>
                    <option value="Simples Nacional">Simples Nacional</option>
                    <option value="Lucro Presumido">Lucro Presumido</option>
                    <option value="Lucro Real">Lucro Real</option>
                  </select>
                </label>
                <label className="block text-sm font-medium text-white/80">
                  Nº de funcionários
                  <input
                    placeholder="Ex.: 5"
                    className={field}
                    value={form.employees}
                    onChange={(e) => setForm({ ...form, employees: e.target.value })}
                  />
                </label>
              </div>
              <label className="block text-sm font-medium text-white/80">
                CNPJ
                <input
                  placeholder="00.000.000/0000-00"
                  className={field}
                  value={form.cnpj}
                  onChange={(e) => setForm({ ...form, cnpj: e.target.value })}
                />
              </label>
              <label className="block text-sm font-medium text-white/80">
                Mensagem
                <textarea
                  rows={4}
                  placeholder="Conte brevemente o que você precisa…"
                  className={`${field} resize-y`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setStep(1);
                  }}
                  className="rounded-full border border-white/15 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 active:scale-[0.96]"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-full bg-white py-3.5 text-sm font-semibold text-night transition hover:bg-white/90 active:scale-[0.96] disabled:opacity-60"
                >
                  {loading ? "Enviando…" : "Enviar solicitação"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
