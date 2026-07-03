export const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'Dashboard' },
  { path: '/leads', label: 'Leads', icon: 'FilterAlt' },
  { path: '/clientes', label: 'Clientes', icon: 'People' },
  { path: '/orcamentos', label: 'Orçamentos', icon: 'RequestQuote' },
  { path: '/projetos', label: 'Projetos', icon: 'Work' },
  { path: '/fluxo-de-caixa', label: 'Fluxo de Caixa', icon: 'AccountBalance' },
  { path: '/funcionarios', label: 'Funcionários', icon: 'Badge' },
  { path: '/perfil', label: 'Perfil da empresa', icon: 'Business' },
  { path: '/perfil/templates-email', label: 'Templates de e-mail', icon: 'Email' },
] as const;

export const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/leads': 'Leads',
  '/clientes': 'Clientes',
  '/orcamentos': 'Orçamentos',
  '/projetos': 'Projetos',
  '/fluxo-de-caixa': 'Fluxo de Caixa',
  '/fluxo-de-caixa/despesas-fixas': 'Despesas fixas',
  '/fluxo-de-caixa/ganhos-fixos': 'Ganhos fixos',
  '/fluxo-de-caixa/parcelamentos': 'Parcelamentos',
  '/funcionarios': 'Funcionários',
  '/perfil': 'Perfil da empresa',
  '/perfil/templates-email': 'Templates de e-mail',
  '/perfil/templates-email/novo': 'Novo template',
};

export function resolveRouteTitle(pathname: string): string | undefined {
  if (routeTitles[pathname]) return routeTitles[pathname];

  const editMatch = pathname.match(/^\/perfil\/templates-email\/(\d+)\/editar$/);
  if (editMatch) return 'Editar template';

  const viewMatch = pathname.match(/^\/perfil\/templates-email\/(\d+)$/);
  if (viewMatch) return 'Template';

  return undefined;
}
