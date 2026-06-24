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

export type CashFlowType = 'ENTRADA' | 'SAIDA';

export type CashFlowStatus = 'PENDENTE' | 'PAGO' | 'CANCELADO';

export type UserRole = 'ADMIN' | 'USUARIO' | 'SYSTEM_ADMIN';
