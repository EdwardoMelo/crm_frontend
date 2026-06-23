import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section id="cta" className="section-pad border-t border-border bg-radial-fade relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.3] [mask-image:radial-gradient(ellipse_50%_60%_at_50%_50%,black,transparent_75%)]" />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
            Assuma o controle da sua empresa.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground text-balance">
            Organize clientes, projetos e finanças em uma única plataforma.
            Crie sua conta em minutos e comece a usar hoje.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/cadastro" className="btn-primary">Começar grátis</Link>
            <Link to="/login" className="btn-secondary">Entrar</Link>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Sem cartão de crédito · Sem compromisso
          </p>
        </div>
      </div>
    </section>
  );
}
