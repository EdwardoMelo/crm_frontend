type Props = { compact?: boolean };

export function AppMockup({ compact = false }: Props) {
  return (
    <div className="relative rounded-2xl border border-border bg-surface-elevated shadow-hero overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.78_0.14_27)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.85_0.14_85)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.78_0.14_150)]" />
        <div className="ml-4 flex h-6 flex-1 items-center rounded-md border border-border bg-background px-3 text-[11px] text-muted-foreground">
          app.domidycrm.com / dashboard
        </div>
      </div>

      <div className="grid grid-cols-[180px_minmax(0,1fr)]">
        <aside className="border-r border-border bg-surface p-3 space-y-1 text-[12px]">
          <div className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">Menu</div>
          {[
            ['Dashboard', true],
            ['Clientes', false],
            ['Orçamentos', false],
            ['Projetos', false],
            ['Fluxo de Caixa', false],
            ['Funcionários', false],
          ].map(([label, active]) => (
            <div
              key={label as string}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                active ? 'bg-primary/8 text-primary font-medium' : 'text-muted-foreground'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-brand' : 'bg-border'}`} />
              {label}
            </div>
          ))}
        </aside>

        <div className="p-5 space-y-4 bg-background">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] text-muted-foreground">Visão geral</div>
              <div className="text-base font-semibold tracking-tight">Dashboard financeiro</div>
            </div>
            <div className="flex gap-2">
              <div className="h-6 w-16 rounded-md border border-border bg-surface" />
              <div className="h-6 w-20 rounded-md bg-primary" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Receita do mês', value: 'R$ 84.320', trend: '+12,4%' },
              { label: 'A receber', value: 'R$ 23.180', trend: '+4,1%' },
              { label: 'Projetos ativos', value: '18', trend: '+3' },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border border-border bg-surface-elevated p-3">
                <div className="text-[10px] text-muted-foreground">{k.label}</div>
                <div className="mt-1 text-sm font-semibold tracking-tight">{k.value}</div>
                <div className="text-[10px] text-[oklch(0.55_0.15_150)] font-medium">{k.trend}</div>
              </div>
            ))}
          </div>

          {!compact && (
            <div className="rounded-lg border border-border bg-surface-elevated p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-[11px] font-medium text-foreground">Fluxo de caixa · últimos 6 meses</div>
                <div className="flex gap-3 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-brand" /> Entradas</span>
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-border" /> Saídas</span>
                </div>
              </div>
              <svg viewBox="0 0 320 90" className="w-full h-24">
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.20 258)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="oklch(0.55 0.20 258)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,70 L40,55 L80,60 L120,40 L160,45 L200,28 L240,35 L280,18 L320,22 L320,90 L0,90 Z"
                  fill="url(#g1)"
                />
                <path
                  d="M0,70 L40,55 L80,60 L120,40 L160,45 L200,28 L240,35 L280,18 L320,22"
                  fill="none"
                  stroke="oklch(0.55 0.20 258)"
                  strokeWidth="2"
                />
                <path
                  d="M0,78 L40,72 L80,75 L120,65 L160,70 L200,60 L240,62 L280,55 L320,58"
                  fill="none"
                  stroke="oklch(0.80 0.02 260)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              </svg>
            </div>
          )}

          <div className="rounded-lg border border-border bg-surface-elevated overflow-hidden">
            <div className="grid grid-cols-[1fr_90px_80px_70px] gap-2 border-b border-border bg-surface px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground">
              <div>Cliente</div><div>Projeto</div><div>Valor</div><div>Status</div>
            </div>
            {[
              ['Construtora Lima', 'Reforma sede', 'R$ 12.400', 'Pago'],
              ['Eng. Souza & CIA', 'Laudo técnico', 'R$ 3.200', 'Aberto'],
              ['Mendes Consultoria', 'Projeto elétrico', 'R$ 8.900', 'Pago'],
            ].map((row) => (
              <div key={row[0]} className="grid grid-cols-[1fr_90px_80px_70px] gap-2 px-3 py-2 text-[11px] border-b border-border last:border-0">
                <div className="font-medium text-foreground truncate">{row[0]}</div>
                <div className="text-muted-foreground truncate">{row[1]}</div>
                <div className="text-foreground">{row[2]}</div>
                <div>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-medium ${
                    row[3] === 'Pago'
                      ? 'bg-[oklch(0.95_0.05_150)] text-[oklch(0.40_0.12_150)]'
                      : 'bg-[oklch(0.96_0.04_85)] text-[oklch(0.45_0.13_75)]'
                  }`}>{row[3]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
