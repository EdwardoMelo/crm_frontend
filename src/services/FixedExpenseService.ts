import { api } from '@api/api';
import type {
  CreateFixedExpenseRequest,
  ListSortParams,
  RenewFixedExpenseRequest,
  UpdateFixedExpenseRequest,
} from '@app-types/request';
import type { CashFlowResponse, FixedExpenseResponse } from '@app-types/response';

export class FixedExpenseService {
  static getAll(params?: ListSortParams): Promise<FixedExpenseResponse[]> {
    return api.get<FixedExpenseResponse[]>('/cashflow/fixed-expenses', { params }).then((r) => r.data);
  }

  static getById(id: number): Promise<FixedExpenseResponse> {
    return api.get<FixedExpenseResponse>(`/cashflow/fixed-expenses/${id}`).then((r) => r.data);
  }

  static getCashFlows(id: number): Promise<CashFlowResponse[]> {
    return api
      .get<CashFlowResponse[]>(`/cashflow/fixed-expenses/${id}/cash-flows`)
      .then((r) => r.data);
  }

  static create(payload: CreateFixedExpenseRequest): Promise<FixedExpenseResponse> {
    return api.post<FixedExpenseResponse>('/cashflow/fixed-expenses', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateFixedExpenseRequest): Promise<FixedExpenseResponse> {
    return api
      .patch<FixedExpenseResponse>(`/cashflow/fixed-expenses/${id}`, payload)
      .then((r) => r.data);
  }

  static renew(id: number, payload: RenewFixedExpenseRequest): Promise<FixedExpenseResponse> {
    return api
      .post<FixedExpenseResponse>(`/cashflow/fixed-expenses/${id}/renew`, payload)
      .then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/cashflow/fixed-expenses/${id}`).then(() => undefined);
  }
}
