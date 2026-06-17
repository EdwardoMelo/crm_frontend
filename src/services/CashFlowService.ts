import { api } from '@api/api';
import type { CreateCashFlowRequest, UpdateCashFlowRequest } from '@app-types/request';
import type { CashFlowResponse } from '@app-types/response';

export class CashFlowService {
  static getAll(): Promise<CashFlowResponse[]> {
    return api.get<CashFlowResponse[]>('/cashflow').then((r) => r.data);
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
}
