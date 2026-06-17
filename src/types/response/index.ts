import type {
  BudgetStatus,
  CashFlowStatus,
  CashFlowType,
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

export interface BudgetResponse {
  id: number;
  clienteId: number;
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
  clienteId: number;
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
  createdAt: string;
  updatedAt: string;
}

export interface DashboardSummaryResponse {
  receitaMes: number;
  despesaMes: number;
  lucroMes: number;
  contasReceber: number;
  contasPagar: number;
  clientesAtivos: number;
  projetosAtivos: number;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export type MeResponse = AuthUser;

export interface ApiErrorBody {
  statusCode: number;
  message: string | string[];
  error: string;
  timestamp: string;
  path: string;
}
