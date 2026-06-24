import { api } from '@api/api';
import type {
  CreateFixedIncomeRequest,
  ListSortParams,
  RenewFixedIncomeRequest,
  UpdateFixedIncomeRequest,
} from '@app-types/request';
import type { CashFlowResponse, FixedIncomeResponse } from '@app-types/response';

export class FixedIncomeService {
  static getAll(params?: ListSortParams): Promise<FixedIncomeResponse[]> {
    return api.get<FixedIncomeResponse[]>('/cashflow/fixed-incomes', { params }).then((r) => r.data);
  }

  static getById(id: number): Promise<FixedIncomeResponse> {
    return api.get<FixedIncomeResponse>(`/cashflow/fixed-incomes/${id}`).then((r) => r.data);
  }

  static getCashFlows(id: number): Promise<CashFlowResponse[]> {
    return api
      .get<CashFlowResponse[]>(`/cashflow/fixed-incomes/${id}/cash-flows`)
      .then((r) => r.data);
  }

  static create(payload: CreateFixedIncomeRequest): Promise<FixedIncomeResponse> {
    return api.post<FixedIncomeResponse>('/cashflow/fixed-incomes', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateFixedIncomeRequest): Promise<FixedIncomeResponse> {
    return api
      .patch<FixedIncomeResponse>(`/cashflow/fixed-incomes/${id}`, payload)
      .then((r) => r.data);
  }

  static renew(id: number, payload: RenewFixedIncomeRequest): Promise<FixedIncomeResponse> {
    return api
      .post<FixedIncomeResponse>(`/cashflow/fixed-incomes/${id}/renew`, payload)
      .then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/cashflow/fixed-incomes/${id}`).then(() => undefined);
  }
}
