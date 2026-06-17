import { api } from '@api/api';
import type { CreateProjectRequest, UpdateProjectRequest } from '@app-types/request';
import type { ProjectResponse } from '@app-types/response';

export class ProjectService {
  static getAll(): Promise<ProjectResponse[]> {
    return api.get<ProjectResponse[]>('/projects').then((r) => r.data);
  }

  static getById(id: number): Promise<ProjectResponse> {
    return api.get<ProjectResponse>(`/projects/${id}`).then((r) => r.data);
  }

  static create(payload: CreateProjectRequest): Promise<ProjectResponse> {
    return api.post<ProjectResponse>('/projects', payload).then((r) => r.data);
  }

  static update(id: number, payload: UpdateProjectRequest): Promise<ProjectResponse> {
    return api.patch<ProjectResponse>(`/projects/${id}`, payload).then((r) => r.data);
  }

  static delete(id: number): Promise<void> {
    return api.delete(`/projects/${id}`).then(() => undefined);
  }
}
