const domidy = [
  'Interface simples e direta',
  'Curva de aprendizado mínima',
  'Financeiro nativamente integrado',
  'Clientes, projetos e caixa no mesmo lugar',
  'Implementação em minutos',
  'Sem funcionalidades desnecessárias',
];

const others = [
  'Excesso de funcionalidades',
  'Curva de aprendizado alta',
  'Integrações complexas e caras',
  'Módulos vendidos separadamente',
  'Implementação que leva semanas',
  'Configuração técnica obrigatória',
];

export function Compare() {
  return (
    <section id="diferenciais" className="section-pad bg-surface border-t border-border">
      <div className="container-page">
        <div className="section-intro">
          <span className="eyebrow">Diferenciais</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            A simplicidade que ERPs tradicionais não entregam.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-primary/20 bg-surface-elevated p-7 shadow-glow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground text-xs font-bold">D</div>
                <span className="font-semibold tracking-tight">Domidy CRM</span>
              </div>
              <span className="rounded-full bg-brand/10 text-brand px-2 py-0.5 text-[10px] font-medium border border-brand/15">
                Recomendado
              </span>
            </div>
            <ul className="mt-6 space-y-3">
              {domidy.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 mt-0.5 shrink-0 text-brand" fill="currentColor">
                    <path d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" />
                  </svg>
                  <span className="text-foreground">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-7">
            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 place-items-center rounded-md bg-muted text-muted-foreground text-xs font-bold">?</div>
              <span className="font-semibold tracking-tight text-muted-foreground">ERPs tradicionais</span>
            </div>
            <ul className="mt-6 space-y-3">
              {others.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" fill="currentColor">
                    <path d="M13.5 6.5l-1-1L10 8 7.5 5.5l-1 1L9 9l-2.5 2.5 1 1L10 10l2.5 2.5 1-1L11 9l2.5-2.5z" />
                  </svg>
                  <span className="text-muted-foreground">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
