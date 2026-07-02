import type { DashboardPeriodFiltersState } from './dashboardPeriodFilters';

export const DASHBOARD_PERIOD_FILTERS_STORAGE_KEY = 'crm_dashboard_period_filters';

function isValidFilterValue(value: unknown): value is DashboardPeriodFiltersState {
  if (!value || typeof value !== 'object') return false;
  const filters = value as Record<string, unknown>;
  return (
    (filters.periodStart === null || typeof filters.periodStart === 'string') &&
    (filters.periodEnd === null || typeof filters.periodEnd === 'string')
  );
}

export function readDashboardPeriodFiltersFromStorage(): DashboardPeriodFiltersState | null {
  try {
    const raw = sessionStorage.getItem(DASHBOARD_PERIOD_FILTERS_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidFilterValue(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeDashboardPeriodFiltersToStorage(state: DashboardPeriodFiltersState): void {
  sessionStorage.setItem(DASHBOARD_PERIOD_FILTERS_STORAGE_KEY, JSON.stringify(state));
}

export function clearDashboardPeriodFiltersStorage(): void {
  sessionStorage.removeItem(DASHBOARD_PERIOD_FILTERS_STORAGE_KEY);
}
