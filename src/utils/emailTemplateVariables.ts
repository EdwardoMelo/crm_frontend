import type { EmailTemplateVariableOption } from '@app-types/response';

export const VARIABLE_DOMAIN_ORDER = ['empresa', 'cliente', 'orcamento', 'usuario'] as const;

export const VARIABLE_DOMAIN_LABELS: Record<(typeof VARIABLE_DOMAIN_ORDER)[number], string> = {
  empresa: 'Empresa',
  cliente: 'Cliente',
  orcamento: 'Orçamento',
  usuario: 'Usuário',
};

export function formatVariableToken(key: string): string {
  return `{{${key}}}`;
}

export function appendVariableToken(corpo: string, key: string): string {
  return `${corpo}${formatVariableToken(key)}`;
}

export function removeLastVariableToken(corpo: string, key: string): string {
  const token = formatVariableToken(key);
  const lastIndex = corpo.lastIndexOf(token);
  if (lastIndex === -1) return corpo;
  return corpo.slice(0, lastIndex) + corpo.slice(lastIndex + token.length);
}

export function groupVariablesByDomain(variables: EmailTemplateVariableOption[]) {
  const groups = new Map<string, EmailTemplateVariableOption[]>();

  for (const variable of variables) {
    const domain = variable.key.split('.')[0] ?? 'outros';
    const list = groups.get(domain) ?? [];
    list.push(variable);
    groups.set(domain, list);
  }

  return VARIABLE_DOMAIN_ORDER.filter((domain) => groups.has(domain)).map((domain) => ({
    domain,
    label: VARIABLE_DOMAIN_LABELS[domain],
    variables: groups.get(domain) ?? [],
  }));
}
