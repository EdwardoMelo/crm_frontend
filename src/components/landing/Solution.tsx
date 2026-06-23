const modules = [
  {
    t: "Clientes",
    d: "Cadastro centralizado com histórico completo de interações, projetos e pagamentos.",
    icon: (
      <path d="M16 11a4 4 0 10-8 0 4 4 0 008 0zm-9 9a5 5 0 0110 0H7z" />
    ),
  },
  {
    t: "Orçamentos",
    d: "Crie propostas em minutos e converta em projetos com um clique.",
    icon: (
      <path d="M5 3h10l4 4v14H5V3zm9 1v5h5" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  {
    t: "Projetos",
    d: "Acompanhe escopo, prazos e entregas com controle completo da execução.",
    icon: (
      <path d="M4 5h16v4H4zM4 11h10v4H4zM4 17h16v2H4z" />
    ),
  },
  {
    t: "Fluxo de Caixa",
    d: "Entradas, saídas e projeções financeiras em uma visão clara e em tempo real.",
    icon: (
      <path d="M3 17l5-5 4 4 8-8" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    t: "Funcionários",
    d: "Organização de pagamentos, salários e responsabilidades da equipe.",
    icon: (
      <path d="M12 12a3 3 0 100-6 3 3 0 000 6zm6 8a6 6 0 10-12 0h12z" />
    ),
  },
  {
    t: "Relatórios",
    d: "Indicadores objetivos sobre receita, despesas e produtividade da equipe.",
    icon: (
      <path d="M4 20V10h3v10H4zm6.5 0V4h3v16h-3zM17 20v-7h3v7h-3z" />
    ),
  },
];

export function Solution() {
  return (
    <section id="solucao" className="section-pad bg-surface border-t border-border">
      <div className="container-page">
        <div className="section-intro">
          <span className="eyebrow">A plataforma</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            Uma única plataforma para organizar sua empresa.
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Todos os módulos que você precisa, integrados nativamente — sem instalar,
            configurar ou conectar dezenas de ferramentas.
          </p>
        </div>

        <div className="mt-12 grid gap-px bg-border rounded-2xl overflow-hidden border border-border md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <div
              key={m.t}
              className="group bg-surface-elevated p-7 transition-colors hover:bg-background"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5 text-primary border border-primary/10">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  {m.icon}
                </svg>
              </div>
              <h3 className="mt-6 font-semibold text-foreground tracking-tight">{m.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{m.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
