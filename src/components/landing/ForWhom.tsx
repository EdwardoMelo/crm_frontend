const personas = [
  { t: 'Engenheiros', d: 'Controle de laudos, projetos técnicos e clientes com histórico completo.' },
  { t: 'Consultores', d: 'Propostas, contratos e cobranças organizados por cliente e projeto.' },
  { t: 'Prestadores de Serviço', d: 'Orçamentos rápidos, agendamento e controle de recebimentos.' },
  { t: 'Pequenas Empresas', d: 'Gestão completa até 50 funcionários sem complexidade de ERP.' },
  { t: 'Escritórios', d: 'Centralize finanças, clientes e operações do escritório em um só lugar.' },
  { t: 'Manutenção', d: 'Ordens de serviço, equipes e faturamento integrados e rastreáveis.' },
];

export function ForWhom() {
  return (
    <section id="para-quem" className="section-pad border-t border-border">
      <div className="container-page">
        <div className="section-intro">
          <span className="eyebrow">Para quem é</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            Feito para quem entrega, não para quem só gerencia.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {personas.map((p) => (
            <div
              key={p.t}
              className="group relative rounded-xl border border-border bg-surface-elevated p-6 transition-all hover:-translate-y-0.5 hover:shadow-elevated"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand border border-brand/15">
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
              <h3 className="mt-6 font-semibold tracking-tight text-foreground">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
