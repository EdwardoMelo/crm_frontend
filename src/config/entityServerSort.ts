import { createEntityServerSort } from '@utils/serverSort';

export const cashFlowServerSort = createEntityServerSort({
  defaultSortBy: 'effectiveDate',
  defaultSortOrder: 'desc',
  gridToApi: {
    effectiveDate: 'effectiveDate',
    dataCompetencia: 'dataCompetencia',
    dataPagamento: 'dataPagamento',
    valor: 'valor',
    descricao: 'descricao',
    createdAt: 'createdAt',
  },
});

export const clientServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    nome: 'nome',
    email: 'email',
    empresa: 'empresa',
    valorOrcado: 'valorOrcado',
    valorVendido: 'valorVendido',
    createdAt: 'createdAt',
  },
});

export const leadServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    nome: 'nome',
    email: 'email',
    empresa: 'empresa',
    status: 'status',
    createdAt: 'createdAt',
  },
});

export const employeeServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    nome: 'nome',
    email: 'email',
    cargo: 'cargo',
    tipoContratacao: 'tipoContratacao',
    salarioBase: 'salarioBase',
    ativo: 'ativo',
    createdAt: 'createdAt',
  },
});

export const budgetServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    titulo: 'titulo',
    valor: 'valor',
    status: 'status',
    dataValidade: 'dataValidade',
    createdAt: 'createdAt',
  },
});

export const projectServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    titulo: 'titulo',
    valorTotal: 'valorTotal',
    status: 'status',
    dataInicio: 'dataInicio',
    dataFimPrevista: 'dataFimPrevista',
    createdAt: 'createdAt',
  },
});

export const fixedExpenseServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    description: 'description',
    amount: 'amount',
    category: 'category',
    startsOn: 'startsOn',
    endsOn: 'endsOn',
    active: 'active',
    createdAt: 'createdAt',
  },
});

export const fixedIncomeServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    description: 'description',
    amount: 'amount',
    category: 'category',
    startsOn: 'startsOn',
    endsOn: 'endsOn',
    active: 'active',
    createdAt: 'createdAt',
  },
});

export const installmentServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    description: 'description',
    type: 'type',
    totalAmount: 'totalAmount',
    installmentCount: 'installmentCount',
    firstDueDate: 'firstDueDate',
    category: 'category',
    status: 'status',
    createdAt: 'createdAt',
  },
});

export const adminTenantServerSort = createEntityServerSort({
  defaultSortBy: 'createdAt',
  defaultSortOrder: 'desc',
  gridToApi: {
    nome: 'nome',
    slug: 'slug',
    tipo: 'tipo',
    ativo: 'ativo',
    totalUsuarios: 'totalUsuarios',
    totalClientes: 'totalClientes',
    createdAt: 'createdAt',
  },
});
