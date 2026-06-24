import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
              D
            </div>
            <div>
              <div className="font-semibold tracking-tight text-foreground">Domidy CRM</div>
              <div className="text-xs text-muted-foreground">
                Gestão simples para empresas que querem crescer.
              </div>
            </div>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <a href="#solucao" className="hover:text-foreground transition-colors">Plataforma</a>
            <Link to="/cadastro" className="hover:text-foreground transition-colors">Criar conta</Link>
            <Link to="/login" className="hover:text-foreground transition-colors">Entrar</Link>
          </nav>
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Domidy CRM. Todos os direitos reservados.</div>
          <div>Feito com cuidado para pequenas empresas brasileiras.</div>
        </div>
      </div>
    </footer>
  );
}
