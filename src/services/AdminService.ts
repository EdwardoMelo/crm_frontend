import { api } from '@api/api';
import type { AdminDashboardSummary, AdminTenantRow } from '@app-types/response';

export class AdminService {
  static getTenants(): Promise<AdminTenantRow[]> {
    return api.get<AdminTenantRow[]>('/admin/tenants').then((r) => r.data);
  }

  static getDashboardSummary(): Promise<AdminDashboardSummary> {
    return api.get<AdminDashboardSummary>('/admin/dashboard').then((r) => r.data);
  }
}
