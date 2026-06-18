import { api } from '@api/api';
import type { UpsertTenantFiscalInfoRequest } from '@app-types/request';
import type { TenantFiscalInfoResponse } from '@app-types/response';

export class TenantFiscalService {
  static get(): Promise<TenantFiscalInfoResponse | null> {
    return api.get<TenantFiscalInfoResponse | null>('/tenant/fiscal-info').then((r) => r.data);
  }

  static upsert(payload: UpsertTenantFiscalInfoRequest): Promise<TenantFiscalInfoResponse> {
    return api.put<TenantFiscalInfoResponse>('/tenant/fiscal-info', payload).then((r) => r.data);
  }
}
