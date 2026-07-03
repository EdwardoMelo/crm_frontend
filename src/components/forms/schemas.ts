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

export const leadSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().email('E-mail inválido').optional().or(z.literal('')),
  telefone: z.string().optional(),
  empresa: z.string().optional(),
  origem: z.string().optional(),
  observacoes: z.string().optional(),
  status: z.enum(['NOVO', 'EM_CONTATO', 'QUALIFICADO', 'CONVERTIDO', 'PERDIDO']).optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;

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
  clienteId: z.number().optional(),
  leadId: z.number().optional(),
  titulo: z.string().min(1, 'Título é obrigatório'),
  descricao: z.string().optional(),
  valor: z.number().min(0.01, 'Valor é obrigatório'),
  status: z
    .enum(['RASCUNHO', 'ENVIADO', 'APROVADO', 'REPROVADO', 'CANCELADO', 'CONVERTIDO'])
    .optional(),
  dataValidade: z.string().optional(),
});

export type BudgetFormData = z.infer<typeof budgetSchema>;

export type BudgetScope = 'client' | 'lead';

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
  budgetId: z.number().optional(),
});

export type CashFlowFormData = z.infer<typeof cashFlowSchema>;

export const fixedItemSchema = z
  .object({
    description: z.string().min(1, 'Descrição é obrigatória'),
    amount: z.number().min(0.01, 'Valor é obrigatório'),
    category: z.string().optional(),
    dueDayOfMonth: z.number().min(1).max(31),
    startsOn: z.string().min(1, 'Início da vigência é obrigatório'),
    endsOn: z.string().min(1, 'Fim da vigência é obrigatório'),
    active: z.boolean().optional(),
  })
  .refine((data) => data.endsOn >= data.startsOn, {
    message: 'Fim da vigência deve ser posterior ao início',
    path: ['endsOn'],
  });

export type FixedItemFormData = z.infer<typeof fixedItemSchema>;

export const fixedExpenseSchema = fixedItemSchema.extend({
  employeeId: z.number().optional(),
});

export type FixedExpenseFormData = z.infer<typeof fixedExpenseSchema>;

export const fixedIncomeSchema = fixedItemSchema.extend({
  clientId: z.number().optional(),
  projectId: z.number().optional(),
});

export type FixedIncomeFormData = z.infer<typeof fixedIncomeSchema>;

export const renewFixedItemSchema = z
  .object({
    startsOn: z.string().min(1, 'Início da vigência é obrigatório'),
    endsOn: z.string().min(1, 'Fim da vigência é obrigatório'),
    amount: z.number().min(0.01).optional(),
    dueDayOfMonth: z.number().min(1).max(31).optional(),
  })
  .refine((data) => data.endsOn >= data.startsOn, {
    message: 'Fim da vigência deve ser posterior ao início',
    path: ['endsOn'],
  });

export type RenewFixedItemFormData = z.infer<typeof renewFixedItemSchema>;

export const installmentPlanSchema = z.object({
  description: z.string().min(1, 'Descrição é obrigatória'),
  type: z.enum(['ENTRADA', 'SAIDA']),
  totalAmount: z.number().min(0.01, 'Valor total é obrigatório'),
  installmentCount: z.number().min(1, 'Mínimo 1 parcela'),
  interestRatePercent: z.number().min(0).optional(),
  firstDueDate: z.string().min(1, 'Primeiro vencimento é obrigatório'),
  category: z.string().optional(),
  clientId: z.number().optional(),
  projectId: z.number().optional(),
});

export type InstallmentPlanFormData = z.infer<typeof installmentPlanSchema>;

export const signupSchema = z
  .object({
    accountType: z.enum(['PESSOA_FISICA', 'EMPRESA']),
    nome: z.string().min(1, 'Nome é obrigatório'),
    nomeEmpresa: z.string().optional(),
    email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
    password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
    confirmPassword: z.string().min(1, 'Confirme a senha'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })
  .refine((data) => data.accountType !== 'EMPRESA' || !!data.nomeEmpresa?.trim(), {
    message: 'Nome da empresa é obrigatório',
    path: ['nomeEmpresa'],
  });

export type SignupFormData = z.infer<typeof signupSchema>;

const digitsOnly = (value: string) => value.replace(/\D/g, '');

export const tenantFiscalSchema = z.object({
  razaoSocial: z.string().min(1, 'Razão social é obrigatória'),
  nomeFantasia: z.string().optional(),
  cnpj: z
    .string()
    .min(1, 'CNPJ é obrigatório')
    .refine((v) => digitsOnly(v).length === 14, 'CNPJ deve ter 14 dígitos'),
  inscricaoEstadual: z.string().optional(),
  inscricaoMunicipal: z.string().optional(),
  regimeTributario: z
    .enum(['SIMPLES_NACIONAL', 'LUCRO_PRESUMIDO', 'LUCRO_REAL', 'MEI', ''])
    .optional(),
  cnaePrincipal: z.string().optional(),
  emailFiscal: z.string().email('E-mail fiscal inválido').optional().or(z.literal('')),
  telefone: z.string().optional(),
  logradouro: z.string().optional(),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().optional(),
  cep: z
    .string()
    .optional()
    .refine((v) => !v || digitsOnly(v).length === 8, 'CEP deve ter 8 dígitos'),
  cidade: z.string().optional(),
  uf: z
    .string()
    .optional()
    .refine((v) => !v || v.length === 2, 'UF deve ter 2 letras'),
  codigoIbgeMunicipio: z
    .string()
    .optional()
    .refine((v) => !v || digitsOnly(v).length === 7, 'Código IBGE deve ter 7 dígitos'),
});

export type TenantFiscalFormData = z.infer<typeof tenantFiscalSchema>;
