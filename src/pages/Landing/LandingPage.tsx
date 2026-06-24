import { Benefits } from '@components/landing/Benefits';
import { Compare } from '@components/landing/Compare';
import { CTA } from '@components/landing/CTA';
import { Footer } from '@components/landing/Footer';
import { ForWhom } from '@components/landing/ForWhom';
import { Hero } from '@components/landing/Hero';
import { Nav } from '@components/landing/Nav';
import { Problem } from '@components/landing/Problem';
import { ProductTour } from '@components/landing/ProductTour';
import { Solution } from '@components/landing/Solution';
import { useEffect } from 'react';

const PAGE_TITLE = 'Domidy CRM — Gestão simples para quem executa projetos';

export function LandingPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="landing-root min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <ProductTour />
        <Benefits />
        <ForWhom />
        <Compare />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
