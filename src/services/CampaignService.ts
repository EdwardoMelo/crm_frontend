import { api } from '@api/api';
import type { CreateEmailCampaignRequest } from '@app-types/request';
import type {
  CreateEmailCampaignResultResponse,
  EmailCampaignDetailResponse,
  EmailCampaignResponse,
} from '@app-types/response';

export class CampaignService {
  static create(
    payload: CreateEmailCampaignRequest,
    file?: File,
  ): Promise<CreateEmailCampaignResultResponse> {
    const formData = new FormData();
    formData.append('recipientType', payload.recipientType);
    formData.append('recipientIds', JSON.stringify(payload.recipientIds));
    formData.append('assunto', payload.assunto);
    formData.append('corpo', payload.corpo);
    if (payload.templateId !== undefined) {
      formData.append('templateId', String(payload.templateId));
    }
    if (file) {
      formData.append('file', file);
    }
    return api
      .post<CreateEmailCampaignResultResponse>('/email-campaigns', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  }

  static getAll(): Promise<EmailCampaignResponse[]> {
    return api.get<EmailCampaignResponse[]>('/email-campaigns').then((r) => r.data);
  }

  static getById(id: number): Promise<EmailCampaignDetailResponse> {
    return api.get<EmailCampaignDetailResponse>(`/email-campaigns/${id}`).then((r) => r.data);
  }
}
