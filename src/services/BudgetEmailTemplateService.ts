import { api } from '@api/api';
import type {
  CreateBudgetEmailTemplateRequest,
  PreviewBudgetEmailTemplateRequest,
  UpdateBudgetEmailTemplateRequest,
} from '@app-types/request';
import type {
  BudgetEmailTemplatePreviewResponse,
  BudgetEmailTemplateResponse,
  BudgetEmailVariableOption,
} from '@app-types/response';

export class BudgetEmailTemplateService {
  static getAll(): Promise<BudgetEmailTemplateResponse[]> {
    return api.get<BudgetEmailTemplateResponse[]>('/budget-email-templates').then((r) => r.data);
  }

  static getVariables(): Promise<BudgetEmailVariableOption[]> {
    return api.get<BudgetEmailVariableOption[]>('/budget-email-templates/variables').then((r) => r.data);
  }

  static getById(id: number): Promise<BudgetEmailTemplateResponse> {
    return api.get<BudgetEmailTemplateResponse>(`/budget-email-templates/${id}`).then((r) => r.data);
  }

  static create(payload: CreateBudgetEmailTemplateRequest): Promise<BudgetEmailTemplateResponse> {
    return api.post<BudgetEmailTemplateResponse>('/budget-email-templates', payload).then((r) => r.data);
  }

  static update(
    id: number,
    payload: UpdateBudgetEmailTemplateRequest,
  ): Promise<BudgetEmailTemplateResponse> {
    return api
      .patch<BudgetEmailTemplateResponse>(`/budget-email-templates/${id}`, payload)
      .then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/budget-email-templates/${id}`).then(() => undefined);
  }

  static preview(
    payload: PreviewBudgetEmailTemplateRequest,
  ): Promise<BudgetEmailTemplatePreviewResponse> {
    return api
      .post<BudgetEmailTemplatePreviewResponse>('/budget-email-templates/preview', payload)
      .then((r) => r.data);
  }
}
