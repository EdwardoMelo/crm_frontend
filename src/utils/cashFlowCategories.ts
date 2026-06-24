import type { CashFlowType } from '@app-types/enums';

export type CashFlowCategoryFlowType = CashFlowType;

export const DEFAULT_ENTRADA_CATEGORIES = [
  'Receita de projeto',
  'Mensalidade / recorrência',
  'Sinal de projeto',
  'Parcela de projeto',
  'Consultoria',
  'Suporte e manutenção',
  'Licenciamento',
  'Reembolso',
  'Outros',
] as const;

export const DEFAULT_SAIDA_CATEGORIES = [
  'Folha de pagamento',
  'Infraestrutura e ferramentas',
  'Marketing e vendas',
  'Administrativo',
  'Impostos e taxas',
  'Serviços terceirizados',
  'Aluguel e facilities',
  'Viagens e deslocamento',
  'Material e equipamentos',
  'Financeiro',
  'Outros',
] as const;

export const CATEGORY_PLACEHOLDERS: Record<CashFlowCategoryFlowType, string> = {
  ENTRADA: 'Ex.: Receita de projeto',
  SAIDA: 'Ex.: Folha de pagamento',
};

export interface CategoryInferenceContext {
  flowType: CashFlowCategoryFlowType;
  employeeId?: number;
  projectId?: number;
  clientId?: number;
}

export function getDefaultCategories(flowType: CashFlowCategoryFlowType): readonly string[] {
  return flowType === 'ENTRADA' ? DEFAULT_ENTRADA_CATEGORIES : DEFAULT_SAIDA_CATEGORIES;
}

export function inferSuggestedCategory(ctx: CategoryInferenceContext): string | null {
  if (ctx.flowType === 'SAIDA' && ctx.employeeId) {
    return 'Folha de pagamento';
  }
  if (ctx.flowType === 'ENTRADA' && ctx.projectId) {
    return 'Receita de projeto';
  }
  if (ctx.flowType === 'ENTRADA' && ctx.clientId && !ctx.projectId) {
    return 'Mensalidade / recorrência';
  }
  return null;
}

function addUniqueCategory(target: string[], seen: Set<string>, value: string): void {
  const key = value.trim().toLowerCase();
  if (!key || seen.has(key)) return;
  seen.add(key);
  target.push(value.trim());
}

export function buildCategoryOptions(
  flowType: CashFlowCategoryFlowType,
  tenantHistory: string[],
  inference?: CategoryInferenceContext,
): string[] {
  const seen = new Set<string>();
  const options: string[] = [];

  const inferred = inference ? inferSuggestedCategory(inference) : null;
  if (inferred) {
    addUniqueCategory(options, seen, inferred);
  }

  tenantHistory.forEach((category) => addUniqueCategory(options, seen, category));
  getDefaultCategories(flowType).forEach((category) => addUniqueCategory(options, seen, category));

  return options;
}

export function buildAllCategoryFilterOptions(tenantHistory: string[]): string[] {
  const seen = new Set<string>();
  const options: string[] = [];

  tenantHistory.forEach((category) => addUniqueCategory(options, seen, category));
  getDefaultCategories('ENTRADA').forEach((category) => addUniqueCategory(options, seen, category));
  getDefaultCategories('SAIDA').forEach((category) => addUniqueCategory(options, seen, category));

  return options;
}
