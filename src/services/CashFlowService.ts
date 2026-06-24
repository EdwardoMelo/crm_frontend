import { api } from '@api/api';
import type {
  CashFlowCategoryListFilters,
  CashFlowListFilters,
  CreateCashFlowRequest,
  UpdateCashFlowRequest,
} from '@app-types/request';
import type { CashFlowCategoryListResponse, CashFlowListResponse, CashFlowResponse } from '@app-types/response';

export class CashFlowService {
  static getAll(filters?: CashFlowListFilters): Promise<CashFlowListResponse> {
    return api.get<CashFlowListResponse>('/cashflow', { params: filters }).then((r) => r.data);
  }

  static getCategories(filters?: CashFlowCategoryListFilters): Promise<CashFlowCategoryListResponse> {
    return api
      .get<CashFlowCategoryListResponse>('/cashflow/categories', { params: filters })
      .then((r) => r.data);
  }

  static getById(id: number): Promise<CashFlowResponse> {
    return api.get<CashFlowResponse>(`/cashflow/${id}`).then((r) => r.data);
  }

  static create(payload: CreateCashFlowRequest): Promise<CashFlowResponse> {
    return api.post<CashFlowResponse>('/cashflow', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateCashFlowRequest): Promise<CashFlowResponse> {
    return api.patch<CashFlowResponse>(`/cashflow/${id}`, payload).then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/cashflow/${id}`).then(() => undefined);
  }

  static uploadNotaFiscal(id: number, file: File): Promise<CashFlowResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return api
      .post<CashFlowResponse>(`/cashflow/${id}/nota-fiscal`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  }

  static deleteNotaFiscal(id: number): Promise<void> {
    return api.delete(`/cashflow/${id}/nota-fiscal`).then(() => undefined);
  }
}
