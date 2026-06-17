import { api } from '@api/api';
import type { DashboardSummaryResponse } from '@app-types/response';

export class DashboardService {
  static getSummary(): Promise<DashboardSummaryResponse> {
    return api.get<DashboardSummaryResponse>('/dashboard/summary').then((r) => r.data);
  }
}
