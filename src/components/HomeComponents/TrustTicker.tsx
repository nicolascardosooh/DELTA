const items = [
  "Abertura de Empresa Ágil",
  "Redução Legal de Impostos",
  "BPO Financeiro",
  "Atendimento Humanizado em Triunfo/RS",
  "Departamento Pessoal sem Sustos",
  "Troca de Contador sem Burocracia",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 pr-10 text-sm font-medium tracking-wide text-white/55">
          <svg viewBox="0 0 12 11" className="h-2.5 w-2.5 text-signal" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M6 1 L11 10 L1 10 Z" />
          </svg>
          <span className="whitespace-nowrap">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Infinite CSS marquee (transform only). Paused on hover, static under reduced motion. */
export default function TrustTicker() {
  return (
    <section aria-label="Diferenciais" className="ticker ticker-mask relative overflow-hidden border-y border-white/[0.06] bg-night py-5">
      <div className="ticker-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
