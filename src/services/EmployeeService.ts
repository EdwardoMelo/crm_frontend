import { api } from '@api/api';
import type { CreateEmployeeRequest, ListSortParams, UpdateEmployeeRequest } from '@app-types/request';
import type { EmployeeResponse } from '@app-types/response';

export class EmployeeService {
  static getAll(params?: ListSortParams): Promise<EmployeeResponse[]> {
    return api.get<EmployeeResponse[]>('/employees', { params }).then((r) => r.data);
  }

  static getById(id: number): Promise<EmployeeResponse> {
    return api.get<EmployeeResponse>(`/employees/${id}`).then((r) => r.data);
  }

  static create(payload: CreateEmployeeRequest): Promise<EmployeeResponse> {
    return api.post<EmployeeResponse>('/employees', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateEmployeeRequest): Promise<EmployeeResponse> {
    return api.patch<EmployeeResponse>(`/employees/${id}`, payload).then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/employees/${id}`).then(() => undefined);
  }
}
