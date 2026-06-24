import type { CashFlowListFiltersState } from './cashFlowListFilters';
import {
  DEFAULT_CASH_FLOW_SORT_BY,
  DEFAULT_CASH_FLOW_SORT_ORDER,
} from '@utils/cashFlowServerSort';

export const CASHFLOW_LIST_FILTERS_STORAGE_KEY = 'crm_cashflow_list_filters';

const SORT_FIELDS = new Set([
  'effectiveDate',
  'dataCompetencia',
  'dataPagamento',
  'valor',
  'descricao',
  'createdAt',
]);

const SORT_ORDERS = new Set(['asc', 'desc']);

function isValidFilterValue(value: unknown): value is CashFlowListFiltersState {
  if (!value || typeof value !== 'object') return false;
  const filters = value as Record<string, unknown>;
  return (
    typeof filters.tipo === 'string' &&
    typeof filters.status === 'string' &&
    typeof filters.sourceType === 'string' &&
    (typeof filters.categoria === 'string' || filters.categoria === undefined) &&
    (filters.periodStart === null || typeof filters.periodStart === 'string') &&
    (filters.periodEnd === null || typeof filters.periodEnd === 'string') &&
    (filters.sortBy === undefined || SORT_FIELDS.has(filters.sortBy as string)) &&
    (filters.sortOrder === undefined || SORT_ORDERS.has(filters.sortOrder as string))
  );
}

export function readCashFlowListFiltersFromStorage(): CashFlowListFiltersState | null {
  try {
    const raw = sessionStorage.getItem(CASHFLOW_LIST_FILTERS_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidFilterValue(parsed)) return null;
    return {
      ...parsed,
      categoria: typeof parsed.categoria === 'string' ? parsed.categoria : 'ALL',
      sortBy:
        typeof parsed.sortBy === 'string' && SORT_FIELDS.has(parsed.sortBy)
          ? parsed.sortBy
          : DEFAULT_CASH_FLOW_SORT_BY,
      sortOrder:
        typeof parsed.sortOrder === 'string' && SORT_ORDERS.has(parsed.sortOrder)
          ? parsed.sortOrder
          : DEFAULT_CASH_FLOW_SORT_ORDER,
    };
  } catch {
    return null;
  }
}

export function writeCashFlowListFiltersToStorage(state: CashFlowListFiltersState): void {
  sessionStorage.setItem(CASHFLOW_LIST_FILTERS_STORAGE_KEY, JSON.stringify(state));
}

export function clearCashFlowListFiltersStorage(): void {
  sessionStorage.removeItem(CASHFLOW_LIST_FILTERS_STORAGE_KEY);
}
