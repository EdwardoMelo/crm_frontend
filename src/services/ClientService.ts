import { api } from '@api/api';
import type { CreateClientRequest, ListSortParams, UpdateClientRequest } from '@app-types/request';
import type { ClientResponse } from '@app-types/response';

export class ClientService {
  static getAll(params?: ListSortParams): Promise<ClientResponse[]> {
    return api.get<ClientResponse[]>('/clients', { params }).then((r) => r.data);
  }

  static getById(id: number): Promise<ClientResponse> {
    return api.get<ClientResponse>(`/clients/${id}`).then((r) => r.data);
  }

  static create(payload: CreateClientRequest): Promise<ClientResponse> {
    return api.post<ClientResponse>('/clients', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateClientRequest): Promise<ClientResponse> {
    return api.patch<ClientResponse>(`/clients/${id}`, payload).then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/clients/${id}`).then(() => undefined);
  }
}
