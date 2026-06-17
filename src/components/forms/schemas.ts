import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const clientSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  telefone: z.string().optional(),
  empresa: z.string().optional(),
  documento: z.string().optional(),
  observacoes: z.string().optional(),
});

export type ClientFormData = z.infer<typeof clientSchema>;

export const employeeSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  telefone: z.string().optional(),
  cargo: z.string().optional(),
  tipoContratacao: z.enum(['CLT', 'PJ', 'FREELANCER', 'PARCEIRO'], {
    message: 'Tipo de contratação é obrigatório',
  }),
  salarioBase: z.number().min(0, 'Salário inválido').optional(),
  ativo: z.boolean().optional(),
});

export type EmployeeFormData = z.infer<typeof employeeSchema>;

export const budgetSchema = z.object({
  clienteId: z.number().min(1, 'Cliente é obrigatório'),
  titulo: z.string().min(1, 'Título é obrigatório'),
  descricao: z.string().optional(),
  valor: z.number().min(0.01, 'Valor é obrigatório'),
  status: z
    .enum(['RASCUNHO', 'ENVIADO', 'APROVADO', 'REPROVADO', 'CANCELADO', 'CONVERTIDO'])
    .optional(),
  dataValidade: z.string().optional(),
});

export type BudgetFormData = z.infer<typeof budgetSchema>;

export const projectSchema = z.object({
  clienteId: z.number().min(1, 'Cliente é obrigatório'),
  budgetId: z.number().optional(),
  titulo: z.string().min(1, 'Título é obrigatório'),
  descricao: z.string().optional(),
  valorTotal: z.number().min(0.01, 'Valor total é obrigatório'),
  status: z.enum(['PLANEJADO', 'EM_ANDAMENTO', 'PAUSADO', 'CONCLUIDO', 'CANCELADO']).optional(),
  dataInicio: z.string().optional(),
  dataFimPrevista: z.string().optional(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

export const cashFlowSchema = z.object({
  descricao: z.string().min(1, 'Descrição é obrigatória'),
  valor: z.number().min(0.01, 'Valor é obrigatório'),
  tipo: z.enum(['ENTRADA', 'SAIDA'], { message: 'Tipo é obrigatório' }),
  status: z.enum(['PENDENTE', 'PAGO', 'CANCELADO']).optional(),
  dataCompetencia: z.string().min(1, 'Data de competência é obrigatória'),
  dataPagamento: z.string().optional(),
  categoria: z.string().optional(),
  projectId: z.number().optional(),
  clientId: z.number().optional(),
  employeeId: z.number().optional(),
});

export type CashFlowFormData = z.infer<typeof cashFlowSchema>;
