import { api } from '@api/api';
import type { CreateBudgetRequest, ListSortParams, SendBudgetEmailRequest, UpdateBudgetRequest } from '@app-types/request';
import type {
  BudgetEmailContextResponse,
  BudgetFileResponse,
  BudgetResponse,
  ProjectResponse,
  SendBudgetEmailResultResponse,
} from '@app-types/response';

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

  static getEmailContext(id: number): Promise<BudgetEmailContextResponse> {
    return api.get<BudgetEmailContextResponse>(`/budgets/${id}/email-context`).then((r) => r.data);
  }

  static uploadFile(id: number, file: File): Promise<BudgetFileResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return api
      .post<BudgetFileResponse>(`/budgets/${id}/file`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  }

  static getFile(id: number): Promise<BudgetFileResponse | null> {
    return api.get<BudgetFileResponse | null>(`/budgets/${id}/file`).then((r) => r.data);
  }

  static deleteFile(id: number): Promise<void> {
    return api.delete(`/budgets/${id}/file`).then(() => undefined);
  }

  static sendEmail(
    id: number,
    payload: SendBudgetEmailRequest,
    file?: File,
  ): Promise<SendBudgetEmailResultResponse> {
    const formData = new FormData();
    formData.append('assunto', payload.assunto);
    formData.append('corpo', payload.corpo);
    if (payload.templateId !== undefined) {
      formData.append('templateId', String(payload.templateId));
    }
    if (payload.saveAsTemplate) {
      formData.append('saveAsTemplate', 'true');
    }
    if (payload.templateNome) {
      formData.append('templateNome', payload.templateNome);
    }
    if (file) {
      formData.append('file', file);
    }
    return api
      .post<SendBudgetEmailResultResponse>(
        `/budgets/${id}/send-email`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } },
      )
      .then((r) => r.data);
  }
}
