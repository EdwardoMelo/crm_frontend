import type {
  BudgetStatus,
  CashFlowSourceType,
  CashFlowStatus,
  CashFlowType,
  FixedItemLifecycleStatus,
  InstallmentPlanStatus,
  LeadStatus,
  ProjectStatus,
} from '@app-types/enums';

export const budgetStatusLabels: Record<BudgetStatus, string> = {
  RASCUNHO: 'Rascunho',
  ENVIADO: 'Enviado',
  APROVADO: 'Aprovado',
  REPROVADO: 'Reprovado',
  CANCELADO: 'Cancelado',
  CONVERTIDO: 'Convertido',
};

export const leadStatusLabels: Record<LeadStatus, string> = {
  NOVO: 'Novo',
  EM_CONTATO: 'Em contato',
  QUALIFICADO: 'Qualificado',
  CONVERTIDO: 'Convertido',
  PERDIDO: 'Perdido',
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

export function getCashFlowTypeColor(type: CashFlowType): 'success' | 'error' {
  return type === 'ENTRADA' ? 'success' : 'error';
}

export const cashFlowSourceTypeLabels: Record<CashFlowSourceType, string> = {
  MANUAL: 'Manual',
  FIXED_EXPENSE: 'Despesa fixa',
  FIXED_INCOME: 'Ganho fixo',
  INSTALLMENT: 'Parcelamento',
};

export const fixedItemLifecycleLabels: Record<FixedItemLifecycleStatus, string> = {
  INACTIVE: 'Inativo',
  SCHEDULED: 'Agendado',
  ACTIVE: 'Vigente',
  EXPIRING_SOON: 'Expira em breve',
  EXPIRED: 'Expirado',
};

export const installmentPlanStatusLabels: Record<InstallmentPlanStatus, string> = {
  ACTIVE: 'Ativo',
  COMPLETED: 'Concluído',
  CANCELLED: 'Cancelado',
};

export function getFixedItemLifecycleColor(
  status: FixedItemLifecycleStatus,
): 'default' | 'success' | 'warning' | 'error' {
  if (status === 'ACTIVE' || status === 'SCHEDULED') return 'success';
  if (status === 'EXPIRING_SOON') return 'warning';
  if (status === 'EXPIRED') return 'error';
  return 'default';
}

export const tipoContratacaoLabels: Record<string, string> = {
  CLT: 'CLT',
  PJ: 'PJ',
  FREELANCER: 'Freelancer',
  PARCEIRO: 'Parceiro',
};

export function getStatusColor(
  status: string,
): 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' {
  const success = ['APROVADO', 'CONCLUIDO', 'PAGO', 'CONVERTIDO', 'QUALIFICADO'];
  const warning = ['ENVIADO', 'PENDENTE', 'EM_ANDAMENTO', 'PAUSADO', 'PLANEJADO', 'EM_CONTATO'];
  const error = ['REPROVADO', 'CANCELADO', 'PERDIDO'];
  const info = ['RASCUNHO', 'NOVO'];

  if (success.includes(status)) return 'success';
  if (warning.includes(status)) return 'warning';
  if (error.includes(status)) return 'error';
  if (info.includes(status)) return 'info';
  return 'default';
}
