import type { DashboardSummaryFilters } from '@app-types/request';
import { getCurrentMonthDateRange } from '@utils/cashFlowPeriod';

export interface DashboardPeriodFiltersState {
  periodStart: string | null;
  periodEnd: string | null;
}

export function getDefaultDashboardPeriodFilters(): DashboardPeriodFiltersState {
  const range = getCurrentMonthDateRange();
  return {
    periodStart: range.start,
    periodEnd: range.end,
  };
}

export function getClearedDashboardPeriodFilters(): DashboardPeriodFiltersState {
  return {
    periodStart: null,
    periodEnd: null,
  };
}

export function toDashboardApiFilters(
  state: DashboardPeriodFiltersState,
): DashboardSummaryFilters {
  const filters: DashboardSummaryFilters = {};
  if (state.periodStart) filters.periodStart = state.periodStart;
  if (state.periodEnd) filters.periodEnd = state.periodEnd;
  return filters;
}
