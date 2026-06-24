import { Link } from 'react-router-dom';

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
            D
          </div>
          <span className="font-semibold tracking-tight text-foreground">Domidy CRM</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#solucao" className="hover:text-foreground transition-colors">Plataforma</a>
          <a href="#produto" className="hover:text-foreground transition-colors">Produto</a>
          <a href="#para-quem" className="hover:text-foreground transition-colors">Para quem é</a>
          <a href="#diferenciais" className="hover:text-foreground transition-colors">Diferenciais</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Entrar
          </Link>
          <Link to="/cadastro" className="btn-primary !h-9 !px-4 !text-sm">
            Começar grátis
          </Link>
        </div>
      </div>
    </header>
  );
}
