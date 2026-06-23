const pains = [
  { t: "Planilhas espalhadas", d: "Informações duplicadas em arquivos diferentes, sem versão única da verdade." },
  { t: "Clientes desorganizados", d: "Contatos, históricos e propostas perdidos entre e-mails e cadernos." },
  { t: "Orçamentos perdidos", d: "Propostas enviadas sem acompanhamento e sem conversão em projetos." },
  { t: "Recebimentos sem controle", d: "Dificuldade para acompanhar quem pagou, quem deve e quando vence." },
  { t: "Falta de visão financeira", d: "Sem clareza sobre entradas, saídas e a saúde real do negócio." },
  { t: "Equipe sem rastreabilidade", d: "Tarefas, pagamentos e responsabilidades dispersos entre canais." },
];

export function Problem() {
  return (
    <section className="section-pad border-t border-border">
      <div className="container-page">
        <div className="section-intro">
          <span className="eyebrow">O problema</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            Gerir uma empresa não deveria ser tão confuso.
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Pequenas empresas e prestadores de serviço perdem tempo e dinheiro tentando organizar
            a operação em ferramentas que não foram feitas para isso.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pains.map((p) => (
            <div
              key={p.t}
              className="group rounded-xl border border-border bg-surface-elevated p-6 transition-all hover:border-foreground/20 hover:shadow-soft"
            >
              <div className="flex items-center gap-2 text-destructive">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm3.5 5.5l-1-1L10 9 7.5 6.5l-1 1L9 10l-2.5 2.5 1 1L10 11l2.5 2.5 1-1L11 10l2.5-2.5z" />
                </svg>
                <span className="text-xs font-medium uppercase tracking-wider">Hoje</span>
              </div>
              <h3 className="mt-5 font-semibold text-foreground">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
