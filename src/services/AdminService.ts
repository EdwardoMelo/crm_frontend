import { api } from '@api/api';
import type { ListSortParams } from '@app-types/request';
import type { AdminDashboardSummary, AdminTenantRow } from '@app-types/response';

export class AdminService {
  static getTenants(params?: ListSortParams): Promise<AdminTenantRow[]> {
    return api.get<AdminTenantRow[]>('/admin/tenants', { params }).then((r) => r.data);
  }

  static getDashboardSummary(): Promise<AdminDashboardSummary> {
    return api.get<AdminDashboardSummary>('/admin/dashboard').then((r) => r.data);
  }
}
