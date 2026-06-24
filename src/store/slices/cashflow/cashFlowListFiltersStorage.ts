import type { CashFlowListFiltersState } from './cashFlowListFilters';

export const CASHFLOW_LIST_FILTERS_STORAGE_KEY = 'crm_cashflow_list_filters';

function isValidFilterValue(value: unknown): value is CashFlowListFiltersState {
  if (!value || typeof value !== 'object') return false;
  const filters = value as Record<string, unknown>;
  return (
    typeof filters.tipo === 'string' &&
    typeof filters.status === 'string' &&
    typeof filters.sourceType === 'string' &&
    (filters.periodStart === null || typeof filters.periodStart === 'string') &&
    (filters.periodEnd === null || typeof filters.periodEnd === 'string')
  );
}

export function readCashFlowListFiltersFromStorage(): CashFlowListFiltersState | null {
  try {
    const raw = sessionStorage.getItem(CASHFLOW_LIST_FILTERS_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidFilterValue(parsed)) return null;
    return parsed;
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
