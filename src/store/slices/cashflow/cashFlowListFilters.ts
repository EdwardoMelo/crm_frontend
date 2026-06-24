import type { CashFlowListFilters } from '@app-types/request';
import type { CashFlowSortField, SortOrder } from '@app-types/enums';
import { getCurrentMonthDateRange } from '@utils/cashFlowPeriod';
import {
  DEFAULT_CASH_FLOW_SORT_BY,
  DEFAULT_CASH_FLOW_SORT_ORDER,
} from '@utils/cashFlowServerSort';

export interface CashFlowListFiltersState {
  tipo: import('@app-types/enums').CashFlowType | 'ALL';
  status: import('@app-types/enums').CashFlowStatus | 'ALL';
  sourceType: import('@app-types/enums').CashFlowSourceType | 'ALL';
  categoria: string | 'ALL';
  periodStart: string | null;
  periodEnd: string | null;
  sortBy: CashFlowSortField;
  sortOrder: SortOrder;
}

export function getDefaultCashFlowListFilters(): CashFlowListFiltersState {
  const range = getCurrentMonthDateRange();
  return {
    tipo: 'ALL',
    status: 'ALL',
    sourceType: 'ALL',
    categoria: 'ALL',
    periodStart: range.start,
    periodEnd: range.end,
    sortBy: DEFAULT_CASH_FLOW_SORT_BY,
    sortOrder: DEFAULT_CASH_FLOW_SORT_ORDER,
  };
}

export function getClearedCashFlowListFilters(): CashFlowListFiltersState {
  return {
    tipo: 'ALL',
    status: 'ALL',
    sourceType: 'ALL',
    categoria: 'ALL',
    periodStart: null,
    periodEnd: null,
    sortBy: DEFAULT_CASH_FLOW_SORT_BY,
    sortOrder: DEFAULT_CASH_FLOW_SORT_ORDER,
  };
}

export function toCashFlowApiFilters(state: CashFlowListFiltersState): CashFlowListFilters {
  const filters: CashFlowListFilters = {
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,
  };
  if (state.periodStart) filters.periodStart = state.periodStart;
  if (state.periodEnd) filters.periodEnd = state.periodEnd;
  if (state.tipo !== 'ALL') filters.tipo = state.tipo;
  if (state.status !== 'ALL') filters.status = state.status;
  if (state.sourceType !== 'ALL') filters.sourceType = state.sourceType;
  if (state.categoria !== 'ALL') filters.categoria = state.categoria;
  return filters;
}
