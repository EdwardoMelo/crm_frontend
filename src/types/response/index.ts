import type {
  BudgetStatus,
  CashFlowStatus,
  CashFlowType,
  LeadStatus,
  ProjectStatus,
  TipoContratacao,
} from '../enums';
import type { AuthUser } from '../request';

export interface ClientResponse {
  id: number;
  nome: string;
  email: string;
  telefone: string | null;
  empresa: string | null;
  documento: string | null;
  observacoes: string | null;
  valorOrcado: number;
  valorVendido: number;
  createdAt: string;
  updatedAt: string;
}

export interface LeadResponse {
  id: number;
  nome: string;
  email: string | null;
  telefone: string | null;
  empresa: string | null;
  origem: string | null;
  observacoes: string | null;
  status: LeadStatus;
  convertedClientId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeResponse {
  id: number;
  nome: string;
  email: string;
  telefone: string | null;
  cargo: string | null;
  tipoContratacao: TipoContratacao;
  salarioBase: number | null;
  ativo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BudgetLeadSummaryResponse {
  id: number;
  nome: string;
  email: string | null;
  telefone: string | null;
  empresa: string | null;
  status: LeadStatus;
  convertedClientId: number | null;
}

export interface BudgetResponse {
  id: number;
  clienteId: number | null;
  leadId: number | null;
  lead: BudgetLeadSummaryResponse | null;
  titulo: string;
  descricao: string | null;
  valor: number;
  status: BudgetStatus;
  dataValidade: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectResponse {
  id: number;
  clienteId: number | null;
  budgetId: number | null;
  titulo: string;
  descricao: string | null;
  valorTotal: number;
  status: ProjectStatus;
  dataInicio: string | null;
  dataFimPrevista: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFileResponse {
  id: number;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
  downloadUrl: string;
}

export interface CashFlowNotaFiscalResponse {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  downloadUrl: string;
}

export interface CashFlowResponse {
  id: number;
  descricao: string;
  valor: number;
  tipo: CashFlowType;
  status: CashFlowStatus;
  dataCompetencia: string;
  dataPagamento: string | null;
  categoria: string | null;
  projectId: number | null;
  clientId: number | null;
  employeeId: number | null;
  budgetId: number | null;
  sourceType: import('../enums').CashFlowSourceType;
  fixedExpenseId: number | null;
  fixedIncomeId: number | null;
  installmentPlanItemId: number | null;
  notaFiscal: CashFlowNotaFiscalResponse | null;
  createdAt: string;
  updatedAt: string;
}

export interface CashFlowSummaryResponse {
  saldoAtual: number;
  saldoPrevisto: number;
}

export interface CashFlowListResponse {
  items: CashFlowResponse[];
  summary: CashFlowSummaryResponse;
}

export interface CashFlowCategoryListResponse {
  categories: string[];
}

export interface FixedExpenseResponse {
  id: number;
  description: string;
  amount: number;
  category: string | null;
  dueDayOfMonth: number;
  startsOn: string;
  endsOn: string;
  active: boolean;
  employeeId: number | null;
  renewedFromId: number | null;
  lifecycleStatus: import('../enums').FixedItemLifecycleStatus;
  daysUntilEnd: number;
  renewalEligible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FixedIncomeResponse {
  id: number;
  description: string;
  amount: number;
  category: string | null;
  dueDayOfMonth: number;
  startsOn: string;
  endsOn: string;
  active: boolean;
  clientId: number | null;
  projectId: number | null;
  renewedFromId: number | null;
  lifecycleStatus: import('../enums').FixedItemLifecycleStatus;
  daysUntilEnd: number;
  renewalEligible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InstallmentPlanItemResponse {
  id: number;
  installmentNumber: number;
  amount: number;
  dueDate: string;
  status: CashFlowStatus;
  paidAt: string | null;
}

export interface InstallmentPlanResponse {
  id: number;
  description: string;
  type: CashFlowType;
  totalAmount: number;
  installmentCount: number;
  interestRatePercent: number | null;
  firstDueDate: string;
  category: string | null;
  clientId: number | null;
  projectId: number | null;
  employeeId: number | null;
  status: import('../enums').InstallmentPlanStatus;
  items: InstallmentPlanItemResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface DashboardMonthSummaryResponse {
  month: number;
  receita: number;
  despesa: number;
  lucro: number;
}

export interface DashboardSummaryResponse {
  receitaMes: number;
  despesaMes: number;
  lucroMes: number;
  contasReceber: number;
  contasPagar: number;
  clientesAtivos: number;
  projetosAtivos: number;
  monthlyBreakdown?: DashboardMonthSummaryResponse[];
}

export interface AdminTenantRow {
  id: number;
  nome: string;
  slug: string;
  tipo: 'PESSOA_FISICA' | 'EMPRESA';
  ativo: boolean;
  createdAt: string;
  totalUsuarios: number;
  totalClientes: number;
}

export interface AdminTopTenantRow {
  id: number;
  nome: string;
  slug: string;
  totalClientes: number;
}

export interface AdminDashboardSummary {
  totalTenants: number;
  tenantsAtivos: number;
  tenantsInativos: number;
  totalUsuarios: number;
  tenantsUltimos30Dias: number;
  usuariosUltimos30Dias: number;
  tenantsPorTipo: Record<'PESSOA_FISICA' | 'EMPRESA', number>;
  totalClientes: number;
  totalProjetos: number;
  totalOrcamentos: number;
  totalMovimentacoes: number;
  topTenantsPorClientes: AdminTopTenantRow[];
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RegisterResponse {
  message: string;
}

export type MeResponse = AuthUser;

export type RegimeTributario =
  | 'SIMPLES_NACIONAL'
  | 'LUCRO_PRESUMIDO'
  | 'LUCRO_REAL'
  | 'MEI';

export interface TenantFiscalInfoResponse {
  id: number;
  tenantId: number;
  razaoSocial: string;
  nomeFantasia: string | null;
  cnpj: string;
  inscricaoEstadual: string | null;
  inscricaoMunicipal: string | null;
  regimeTributario: RegimeTributario | null;
  cnaePrincipal: string | null;
  emailFiscal: string | null;
  telefone: string | null;
  logradouro: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cep: string | null;
  cidade: string | null;
  uf: string | null;
  codigoIbgeMunicipio: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiErrorBody {
  statusCode: number;
  message: string | string[];
  error: string;
  timestamp: string;
  path: string;
}

export interface BudgetFileResponse {
  id: number;
  budgetId: number;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  downloadUrl: string;
  createdAt: string;
}

export interface BudgetEmailEmpresaContext {
  nome: string;
  razaoSocial: string | null;
  nomeFantasia: string | null;
  cnpj: string | null;
  email: string | null;
  telefone: string | null;
  endereco: string | null;
}

export interface BudgetEmailClienteContext {
  nome: string;
  email: string;
  telefone: string | null;
  empresa: string | null;
  documento: string | null;
}

export interface BudgetEmailOrcamentoContext {
  titulo: string;
  valor: number;
  valorFormatado: string;
  descricao: string | null;
  validade: string | null;
  validadeFormatada: string | null;
}

export interface BudgetEmailUsuarioContext {
  nome: string;
  email: string;
}

export interface EmailTemplateResponse {
  id: number;
  nome: string;
  assunto: string;
  corpo: string;
  variaveis: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BudgetEmailContextResponse {
  empresa: BudgetEmailEmpresaContext;
  cliente: BudgetEmailClienteContext;
  orcamento: BudgetEmailOrcamentoContext;
  usuario: BudgetEmailUsuarioContext;
  arquivo: BudgetFileResponse | null;
  templates: EmailTemplateResponse[];
  assuntoSugerido: string;
  destinatario: string;
}

export interface EmailTemplatePreviewResponse {
  assunto: string;
  corpo: string;
  variaveis: string[];
}

export interface SendBudgetEmailResultResponse {
  emailLogId: number;
  budgetStatus: string;
  modoAnexo: 'ANEXO' | 'LINK';
}

export interface EmailTemplateVariableOption {
  key: string;
  label: string;
}

export interface SuggestEmailTemplateResponse {
  assunto: string;
  corpo: string;
  variaveis: string[];
}

export type CampaignRecipientType = 'CLIENT' | 'LEAD';

export type EmailCampaignStatus =
  | 'PROCESSANDO'
  | 'CONCLUIDA'
  | 'CONCLUIDA_COM_FALHAS'
  | 'FALHA';

export type QueuedEmailStatus = 'PENDENTE' | 'PROCESSANDO' | 'ENVIADO' | 'FALHA';

export interface EmailCampaignResponse {
  id: number;
  templateId: number | null;
  assunto: string;
  corpo: string;
  anexoNome: string | null;
  status: EmailCampaignStatus;
  totalDestinatarios: number;
  totalEnviados: number;
  totalFalhados: number;
  totalIgnorados: number;
  totalPendentes: number;
  createdAt: string;
  updatedAt: string;
}

export interface QueuedEmailItemResponse {
  id: number;
  recipientType: CampaignRecipientType;
  recipientId: number;
  destinatario: string;
  status: QueuedEmailStatus;
  erro: string | null;
  tentativas: number;
  dataEnvio: string | null;
}

export interface EmailCampaignDetailResponse extends EmailCampaignResponse {
  destinatarios: QueuedEmailItemResponse[];
}

export interface CreateEmailCampaignResultResponse {
  campaignId: number;
  totalDestinatarios: number;
  totalIgnorados: number;
  status: EmailCampaignStatus;
}
