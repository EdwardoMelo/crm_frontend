import { Link } from 'react-router-dom';
import { AppMockup } from './AppMockup';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-radial-fade">
      <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent_75%)]" />
      <div className="container-page relative pt-20 pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="animate-fade-up flex justify-center">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Gestão simples para empresas que querem crescer
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl mx-auto text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground animate-fade-up delay-100">
            Controle clientes, projetos e finanças em um único lugar.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground text-balance max-w-2xl mx-auto animate-fade-up delay-200">
            O Domidy CRM organiza a operação e o fluxo financeiro da sua empresa — sem
            planilhas, sem ERPs complexos, sem curva de aprendizado.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-up delay-300">
            <Link to="/cadastro" className="btn-primary">Começar grátis</Link>
            <Link to="/login" className="btn-secondary">Entrar</Link>
          </div>
          <div className="mt-5 text-xs text-muted-foreground animate-fade-in delay-300">
            Sem cartão de crédito · Onboarding em minutos
          </div>
        </div>

        <div className="mt-16 mx-auto max-w-5xl animate-fade-up delay-300">
          <AppMockup />
        </div>
      </div>
    </section>
  );
}
