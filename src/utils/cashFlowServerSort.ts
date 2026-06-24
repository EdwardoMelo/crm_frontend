import type { GridSortModel } from '@mui/x-data-grid';
import type { CashFlowSortField, SortOrder } from '@app-types/enums';
import { cashFlowServerSort } from '@config/entityServerSort';

export const DEFAULT_CASH_FLOW_SORT_BY = cashFlowServerSort.defaultSortBy;
export const DEFAULT_CASH_FLOW_SORT_ORDER = cashFlowServerSort.defaultSortOrder;
export const DEFAULT_CASH_FLOW_GRID_SORT_FIELD = 'effectiveDate';

export function gridSortModelToApiFilters(
  model: GridSortModel,
): Pick<import('@app-types/request').CashFlowListFilters, 'sortBy' | 'sortOrder'> {
  return cashFlowServerSort.gridSortModelToApi(model);
}

export function apiSortToGridModel(
  sortBy: CashFlowSortField,
  sortOrder: SortOrder,
): GridSortModel {
  return cashFlowServerSort.apiSortToGridModel(sortBy, sortOrder);
}
