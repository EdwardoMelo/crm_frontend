import { api } from '@api/api';
import type { DashboardSummaryFilters } from '@app-types/request';
import type { DashboardSummaryResponse } from '@app-types/response';

export class DashboardService {
  static getSummary(filters: DashboardSummaryFilters = {}): Promise<DashboardSummaryResponse> {
    return api.get<DashboardSummaryResponse>('/dashboard/summary', { params: filters }).then((r) => r.data);
  }
}
