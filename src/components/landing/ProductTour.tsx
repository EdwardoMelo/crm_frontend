import { AppMockup } from './AppMockup';

const screens = [
  { k: 'Dashboard', d: 'Visão geral de receita, projetos e indicadores chave da empresa.' },
  { k: 'Clientes', d: 'Base centralizada com histórico, propostas e financeiro por cliente.' },
  { k: 'Orçamentos', d: 'Propostas profissionais criadas em minutos, prontas para envio.' },
  { k: 'Fluxo de Caixa', d: 'Entradas, saídas e projeções que mostram a saúde do negócio.' },
  { k: 'Projetos', d: 'Escopo, prazos e responsáveis em um único painel de controle.' },
];

export function ProductTour() {
  return (
    <section id="produto" className="section-pad border-t border-border">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <div className="section-intro">
              <span className="eyebrow">Produto</span>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                Pensado para clareza, construído para o dia a dia.
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Uma interface limpa, rápida e direta. Cada tela foi desenhada para resolver
                um problema real de quem gere uma empresa.
              </p>
            </div>

            <ul className="mt-8 space-y-4">
              {screens.map((s) => (
                <li key={s.k} className="flex gap-3">
                  <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <div>
                    <div className="text-sm font-medium text-foreground">{s.k}</div>
                    <div className="text-sm text-muted-foreground">{s.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <AppMockup />
            <div className="grid sm:grid-cols-2 gap-6">
              <MiniCard
                title="Orçamentos"
                rows={[
                  ['#2041', 'R$ 12.400', 'Enviado'],
                  ['#2040', 'R$ 3.200', 'Aprovado'],
                  ['#2039', 'R$ 8.900', 'Rascunho'],
                ]}
              />
              <MiniCard
                title="Clientes recentes"
                rows={[
                  ['Construtora Lima', '12 projetos', 'Ativo'],
                  ['Eng. Souza & CIA', '4 projetos', 'Ativo'],
                  ['Mendes Consultoria', '9 projetos', 'Ativo'],
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniCard({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="rounded-xl border border-border bg-surface-elevated shadow-soft overflow-hidden">
      <div className="border-b border-border bg-surface px-4 py-2.5 text-xs font-medium text-foreground">
        {title}
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r[0]} className="grid grid-cols-3 items-center px-4 py-2.5 text-xs">
            <div className="font-medium text-foreground truncate">{r[0]}</div>
            <div className="text-muted-foreground truncate">{r[1]}</div>
            <div className="text-right">
              <span className="inline-flex items-center rounded-full bg-primary/5 text-primary px-2 py-0.5 text-[10px] font-medium border border-primary/10">
                {r[2]}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
