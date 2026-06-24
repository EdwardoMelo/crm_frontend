import type { CashFlowListFilters } from '@app-types/request';
import type { CashFlowSourceType, CashFlowStatus, CashFlowType } from '@app-types/enums';
import { getCurrentMonthDateRange } from '@utils/cashFlowPeriod';

export interface CashFlowListFiltersState {
  tipo: CashFlowType | 'ALL';
  status: CashFlowStatus | 'ALL';
  sourceType: CashFlowSourceType | 'ALL';
  periodStart: string | null;
  periodEnd: string | null;
}

export function getDefaultCashFlowListFilters(): CashFlowListFiltersState {
  const range = getCurrentMonthDateRange();
  return {
    tipo: 'ALL',
    status: 'ALL',
    sourceType: 'ALL',
    periodStart: range.start,
    periodEnd: range.end,
  };
}

export function getClearedCashFlowListFilters(): CashFlowListFiltersState {
  return {
    tipo: 'ALL',
    status: 'ALL',
    sourceType: 'ALL',
    periodStart: null,
    periodEnd: null,
  };
}

export function toCashFlowApiFilters(state: CashFlowListFiltersState): CashFlowListFilters {
  const filters: CashFlowListFilters = {};
  if (state.periodStart) filters.periodStart = state.periodStart;
  if (state.periodEnd) filters.periodEnd = state.periodEnd;
  if (state.tipo !== 'ALL') filters.tipo = state.tipo;
  if (state.status !== 'ALL') filters.status = state.status;
  if (state.sourceType !== 'ALL') filters.sourceType = state.sourceType;
  return filters;
}
