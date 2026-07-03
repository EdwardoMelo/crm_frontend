export type TipoContratacao = 'CLT' | 'PJ' | 'FREELANCER' | 'PARCEIRO';

export type BudgetStatus =
  | 'RASCUNHO'
  | 'ENVIADO'
  | 'APROVADO'
  | 'REPROVADO'
  | 'CANCELADO'
  | 'CONVERTIDO';

export type ProjectStatus =
  | 'PLANEJADO'
  | 'EM_ANDAMENTO'
  | 'PAUSADO'
  | 'CONCLUIDO'
  | 'CANCELADO';

export type LeadStatus =
  | 'NOVO'
  | 'EM_CONTATO'
  | 'QUALIFICADO'
  | 'CONVERTIDO'
  | 'PERDIDO';

export type CashFlowType = 'ENTRADA' | 'SAIDA';

export type CashFlowStatus = 'PENDENTE' | 'PAGO' | 'CANCELADO';

export type CashFlowSourceType = 'MANUAL' | 'FIXED_EXPENSE' | 'FIXED_INCOME' | 'INSTALLMENT';

export type CashFlowSortField =
  | 'effectiveDate'
  | 'dataCompetencia'
  | 'dataPagamento'
  | 'valor'
  | 'descricao'
  | 'createdAt';

export type SortOrder = 'asc' | 'desc';

export type FixedItemLifecycleStatus =
  | 'INACTIVE'
  | 'SCHEDULED'
  | 'ACTIVE'
  | 'EXPIRING_SOON'
  | 'EXPIRED';

export type InstallmentPlanStatus = 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

export type UserRole = 'ADMIN' | 'USUARIO' | 'SYSTEM_ADMIN';
