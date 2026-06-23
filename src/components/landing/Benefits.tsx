const items = [
  { t: 'Visão financeira clara', d: 'Veja entradas, saídas e projeções em tempo real.' },
  { t: 'Controle centralizado', d: 'Tudo da empresa em uma única plataforma.' },
  { t: 'Menos planilhas', d: 'Reduza o caos de arquivos e perdas de informação.' },
  { t: 'Previsibilidade', d: 'Antecipe recebimentos e despesas com confiança.' },
  { t: 'Mais produtividade', d: 'Equipe focada em entregar, não em organizar.' },
  { t: 'Organização real', d: 'Processos claros, responsabilidades definidas.' },
];

export function Benefits() {
  return (
    <section className="section-pad bg-primary text-primary-foreground">
      <div className="container-page">
        <div className="section-intro">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/5 px-3 py-1.5 text-xs font-medium text-primary-foreground/80">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            Benefícios
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            Menos tempo organizando.
            <br />
            <span className="text-primary-foreground/60">Mais tempo produzindo.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((b) => (
            <div key={b.t} className="border-t border-primary-foreground/15 pt-5">
              <div className="flex items-center gap-2 text-brand-accent">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                  <path d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" />
                </svg>
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{b.t}</h3>
              <p className="mt-1.5 text-sm text-primary-foreground/65 leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
