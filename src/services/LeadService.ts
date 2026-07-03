import { api } from '@api/api';
import type {
  ConvertLeadRequest,
  CreateLeadRequest,
  ListSortParams,
  UpdateLeadRequest,
} from '@app-types/request';
import type { ClientResponse, LeadResponse } from '@app-types/response';

export class LeadService {
  static getAll(params?: ListSortParams): Promise<LeadResponse[]> {
    return api.get<LeadResponse[]>('/leads', { params }).then((r) => r.data);
  }

  static getById(id: number): Promise<LeadResponse> {
    return api.get<LeadResponse>(`/leads/${id}`).then((r) => r.data);
  }

  static create(payload: CreateLeadRequest): Promise<LeadResponse> {
    return api.post<LeadResponse>('/leads', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateLeadRequest): Promise<LeadResponse> {
    return api.patch<LeadResponse>(`/leads/${id}`, payload).then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/leads/${id}`).then(() => undefined);
  }

  static convertToClient(id: number, payload: ConvertLeadRequest): Promise<ClientResponse> {
    return api.post<ClientResponse>(`/leads/${id}/convert`, payload).then((r) => r.data);
  }
}
