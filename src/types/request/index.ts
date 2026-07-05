import type { UserRole, SortOrder } from '../enums';

export interface ListSortParams {
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export type AccountType = 'PESSOA_FISICA' | 'EMPRESA';

export interface RegisterRequest {
  accountType: AccountType;
  nome: string;
  nomeEmpresa?: string;
  email: string;
  password: string;
}

export interface CreateClientRequest {
  nome: string;
  email: string;
  telefone?: string;
  empresa?: string;
  documento?: string;
  observacoes?: string;
}

export type UpdateClientRequest = Partial<CreateClientRequest>;

export interface CreateLeadRequest {
  nome: string;
  email?: string;
  telefone?: string;
  empresa?: string;
  origem?: string;
  observacoes?: string;
  status?: import('../enums').LeadStatus;
}

export type UpdateLeadRequest = Partial<CreateLeadRequest>;

export interface ConvertLeadRequest {
  nome: string;
  email: string;
  telefone?: string;
  empresa?: string;
  documento?: string;
  observacoes?: string;
}

export interface CreateEmailCampaignRequest {
  recipientType: 'CLIENT' | 'LEAD';
  recipientIds: number[];
  assunto: string;
  corpo: string;
  templateId?: number;
}

export interface CreateEmployeeRequest {
  nome: string;
  email: string;
  telefone?: string;
  cargo?: string;
  tipoContratacao: import('../enums').TipoContratacao;
  salarioBase?: number;
  ativo?: boolean;
}

export type UpdateEmployeeRequest = Partial<CreateEmployeeRequest>;

export interface CreateBudgetRequest {
  clienteId?: number;
  leadId?: number;
  titulo: string;
  descricao?: string;
  valor: number;
  status?: import('../enums').BudgetStatus;
  dataValidade?: string;
}

export type UpdateBudgetRequest = Partial<CreateBudgetRequest>;

export interface CreateProjectRequest {
  clienteId?: number;
  budgetId?: number;
  titulo: string;
  descricao?: string;
  valorTotal: number;
  status?: import('../enums').ProjectStatus;
  dataInicio?: string;
  dataFimPrevista?: string;
}

export type UpdateProjectRequest = Partial<CreateProjectRequest>;

export interface CreateCashFlowRequest {
  descricao: string;
  valor: number;
  tipo: import('../enums').CashFlowType;
  status?: import('../enums').CashFlowStatus;
  dataCompetencia: string;
  dataPagamento?: string;
  categoria?: string;
  projectId?: number;
  clientId?: number;
  employeeId?: number;
  budgetId?: number;
}

export type UpdateCashFlowRequest = Partial<CreateCashFlowRequest>;

export interface CashFlowListFilters {
  tipo?: import('../enums').CashFlowType;
  status?: import('../enums').CashFlowStatus;
  sourceType?: import('../enums').CashFlowSourceType;
  periodStart?: string;
  periodEnd?: string;
  categoria?: string;
  sortBy?: import('../enums').CashFlowSortField;
  sortOrder?: import('../enums').SortOrder;
}

export interface DashboardSummaryFilters {
  periodStart?: string;
  periodEnd?: string;
}

export interface CashFlowCategoryListFilters {
  tipo?: import('../enums').CashFlowType;
}

export interface CreateFixedExpenseRequest {
  description: string;
  amount: number;
  category?: string;
  dueDayOfMonth: number;
  startsOn: string;
  endsOn: string;
  active?: boolean;
  employeeId?: number;
}

export type UpdateFixedExpenseRequest = Partial<
  Omit<CreateFixedExpenseRequest, 'startsOn' | 'endsOn'>
>;

export interface RenewFixedExpenseRequest {
  startsOn: string;
  endsOn: string;
  amount?: number;
  dueDayOfMonth?: number;
}

export interface CreateFixedIncomeRequest {
  description: string;
  amount: number;
  category?: string;
  dueDayOfMonth: number;
  startsOn: string;
  endsOn: string;
  active?: boolean;
  clientId?: number;
  projectId?: number;
}

export type UpdateFixedIncomeRequest = Partial<
  Omit<CreateFixedIncomeRequest, 'startsOn' | 'endsOn'>
>;

export interface RenewFixedIncomeRequest {
  startsOn: string;
  endsOn: string;
  amount?: number;
  dueDayOfMonth?: number;
}

export interface CreateInstallmentPlanRequest {
  description: string;
  type: import('../enums').CashFlowType;
  totalAmount: number;
  installmentCount: number;
  interestRatePercent?: number;
  firstDueDate: string;
  category?: string;
  clientId?: number;
  projectId?: number;
  employeeId?: number;
}

export interface AuthUser {
  id: number;
  nome: string;
  email: string;
  role: UserRole;
  tenantId: number;
  tenantNome: string;
  tenantSlug: string;
}

export interface UpsertTenantFiscalInfoRequest {
  razaoSocial: string;
  nomeFantasia?: string;
  cnpj: string;
  inscricaoEstadual?: string;
  inscricaoMunicipal?: string;
  regimeTributario?: import('../response').RegimeTributario;
  cnaePrincipal?: string;
  emailFiscal?: string;
  telefone?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cep?: string;
  cidade?: string;
  uf?: string;
  codigoIbgeMunicipio?: string;
}

export interface SendBudgetEmailRequest {
  assunto: string;
  corpo: string;
  templateId?: number;
}

export interface CreateEmailTemplateRequest {
  nome: string;
  assunto: string;
  corpo: string;
  variaveis?: string[];
}

export type UpdateEmailTemplateRequest = Partial<CreateEmailTemplateRequest>;

export interface PreviewEmailTemplateRequest {
  assunto: string;
  corpo: string;
}

export type EmailTemplateTone = 'formal' | 'descontraido' | 'minimalista';

export type EmailTemplateSuggestionMode = 'generate' | 'improve';

export interface SuggestEmailTemplateRequest {
  mode: EmailTemplateSuggestionMode;
  tone: EmailTemplateTone;
  variables: Array<{ key: string; label: string }>;
  assuntoDraft?: string;
  corpoDraft?: string;
}
