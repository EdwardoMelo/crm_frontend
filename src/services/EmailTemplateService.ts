import { api } from '@api/api';
import type {
  CreateEmailTemplateRequest,
  PreviewEmailTemplateRequest,
  SuggestEmailTemplateRequest,
  UpdateEmailTemplateRequest,
} from '@app-types/request';
import type {
  EmailTemplatePreviewResponse,
  EmailTemplateResponse,
  EmailTemplateVariableOption,
  SuggestEmailTemplateResponse,
} from '@app-types/response';

export class EmailTemplateService {
  static getAll(): Promise<EmailTemplateResponse[]> {
    return api.get<EmailTemplateResponse[]>('/email-templates').then((r) => r.data);
  }

  static getVariables(): Promise<EmailTemplateVariableOption[]> {
    return api.get<EmailTemplateVariableOption[]>('/email-templates/variables').then((r) => r.data);
  }

  static getById(id: number): Promise<EmailTemplateResponse> {
    return api.get<EmailTemplateResponse>(`/email-templates/${id}`).then((r) => r.data);
  }

  static create(payload: CreateEmailTemplateRequest): Promise<EmailTemplateResponse> {
    return api.post<EmailTemplateResponse>('/email-templates', payload).then((r) => r.data);
  }

  static update(
    id: number,
    payload: UpdateEmailTemplateRequest,
  ): Promise<EmailTemplateResponse> {
    return api
      .patch<EmailTemplateResponse>(`/email-templates/${id}`, payload)
      .then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/email-templates/${id}`).then(() => undefined);
  }

  static preview(
    budgetId: number,
    payload: PreviewEmailTemplateRequest,
  ): Promise<EmailTemplatePreviewResponse> {
    return api
      .post<EmailTemplatePreviewResponse>(`/budgets/${budgetId}/email-template-preview`, payload)
      .then((r) => r.data);
  }

  static suggest(payload: SuggestEmailTemplateRequest): Promise<SuggestEmailTemplateResponse> {
    return api
      .post<SuggestEmailTemplateResponse>('/email-templates/suggest', payload, {
        timeout: 90_000,
      })
      .then((r) => r.data);
  }
}
