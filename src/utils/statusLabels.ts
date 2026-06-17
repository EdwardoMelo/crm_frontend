import type { BudgetStatus, CashFlowStatus, CashFlowType, ProjectStatus } from '@app-types/enums';

export const budgetStatusLabels: Record<BudgetStatus, string> = {
  RASCUNHO: 'Rascunho',
  ENVIADO: 'Enviado',
  APROVADO: 'Aprovado',
  REPROVADO: 'Reprovado',
  CANCELADO: 'Cancelado',
  CONVERTIDO: 'Convertido',
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  PLANEJADO: 'Planejado',
  EM_ANDAMENTO: 'Em andamento',
  PAUSADO: 'Pausado',
  CONCLUIDO: 'Concluído',
  CANCELADO: 'Cancelado',
};

export const cashFlowStatusLabels: Record<CashFlowStatus, string> = {
  PENDENTE: 'Pendente',
  PAGO: 'Pago',
  CANCELADO: 'Cancelado',
};

export const cashFlowTypeLabels: Record<CashFlowType, string> = {
  ENTRADA: 'Entrada',
  SAIDA: 'Saída',
};

export const tipoContratacaoLabels: Record<string, string> = {
  CLT: 'CLT',
  PJ: 'PJ',
  FREELANCER: 'Freelancer',
  PARCEIRO: 'Parceiro',
};

export function getStatusColor(
  status: string,
): 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' {
  const success = ['APROVADO', 'CONCLUIDO', 'PAGO', 'CONVERTIDO'];
  const warning = ['ENVIADO', 'PENDENTE', 'EM_ANDAMENTO', 'PAUSADO', 'PLANEJADO'];
  const error = ['REPROVADO', 'CANCELADO'];
  const info = ['RASCUNHO'];

  if (success.includes(status)) return 'success';
  if (warning.includes(status)) return 'warning';
  if (error.includes(status)) return 'error';
  if (info.includes(status)) return 'info';
  return 'default';
}
