import { api } from '@api/api';
import type { CreateInstallmentPlanRequest, ListSortParams } from '@app-types/request';
import type { InstallmentPlanResponse } from '@app-types/response';

export interface InstallmentPreviewRow {
  installmentNumber: number;
  amount: number;
  dueDate: string;
}

export class InstallmentPlanService {
  static getAll(params?: ListSortParams): Promise<InstallmentPlanResponse[]> {
    return api.get<InstallmentPlanResponse[]>('/cashflow/installments', { params }).then((r) => r.data);
  }

  static getById(id: number): Promise<InstallmentPlanResponse> {
    return api.get<InstallmentPlanResponse>(`/cashflow/installments/${id}`).then((r) => r.data);
  }

  static preview(payload: CreateInstallmentPlanRequest): Promise<InstallmentPreviewRow[]> {
    return api
      .post<InstallmentPreviewRow[]>('/cashflow/installments/preview', payload)
      .then((r) => r.data);
  }

  static create(payload: CreateInstallmentPlanRequest): Promise<InstallmentPlanResponse> {
    return api.post<InstallmentPlanResponse>('/cashflow/installments', payload).then((r) => r.data);
  }

  static cancel(id: number): Promise<InstallmentPlanResponse> {
    return api
      .post<InstallmentPlanResponse>(`/cashflow/installments/${id}/cancel`)
      .then((r) => r.data);
  }
}
