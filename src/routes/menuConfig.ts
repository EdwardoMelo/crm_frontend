export const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'Dashboard' },
  { path: '/clientes', label: 'Clientes', icon: 'People' },
  { path: '/orcamentos', label: 'Orçamentos', icon: 'RequestQuote' },
  { path: '/projetos', label: 'Projetos', icon: 'Work' },
  { path: '/fluxo-de-caixa', label: 'Fluxo de Caixa', icon: 'AccountBalance' },
  { path: '/funcionarios', label: 'Funcionários', icon: 'Badge' },
  { path: '/perfil', label: 'Perfil da empresa', icon: 'Business' },
  { path: '/perfil/templates-orcamento', label: 'Templates de e-mail', icon: 'Email' },
] as const;

export const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/clientes': 'Clientes',
  '/orcamentos': 'Orçamentos',
  '/projetos': 'Projetos',
  '/fluxo-de-caixa': 'Fluxo de Caixa',
  '/fluxo-de-caixa/despesas-fixas': 'Despesas fixas',
  '/fluxo-de-caixa/ganhos-fixos': 'Ganhos fixos',
  '/fluxo-de-caixa/parcelamentos': 'Parcelamentos',
  '/funcionarios': 'Funcionários',
  '/perfil': 'Perfil da empresa',
  '/perfil/templates-orcamento': 'Templates de e-mail',
};
