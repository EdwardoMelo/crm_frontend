import { api } from '@api/api';
import type { CreateBudgetRequest, ListSortParams, UpdateBudgetRequest } from '@app-types/request';
import type { BudgetResponse, ProjectResponse } from '@app-types/response';

export class BudgetService {
  static getAll(params?: ListSortParams): Promise<BudgetResponse[]> {
    return api.get<BudgetResponse[]>('/budgets', { params }).then((r) => r.data);
  }

  static getById(id: number): Promise<BudgetResponse> {
    return api.get<BudgetResponse>(`/budgets/${id}`).then((r) => r.data);
  }

  static create(payload: CreateBudgetRequest): Promise<BudgetResponse> {
    return api.post<BudgetResponse>('/budgets', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateBudgetRequest): Promise<BudgetResponse> {
    return api.patch<BudgetResponse>(`/budgets/${id}`, payload).then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/budgets/${id}`).then(() => undefined);
  }

  static convertToProject(id: number): Promise<ProjectResponse> {
    return api.post<ProjectResponse>(`/budgets/${id}/convert`).then((r) => r.data);
  }
}
