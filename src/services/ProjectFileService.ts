import { api } from '@api/api';
import type { ProjectFileResponse } from '@app-types/response';

export class ProjectFileService {
  static list(projectId: number): Promise<ProjectFileResponse[]> {
    return api.get<ProjectFileResponse[]>(`/projects/${projectId}/files`).then((r) => r.data);
  }

  static upload(projectId: number, file: File): Promise<ProjectFileResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return api
      .post<ProjectFileResponse>(`/projects/${projectId}/files`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  }

  static delete(projectId: number, fileId: number): Promise<void> {
    return api.delete(`/projects/${projectId}/files/${fileId}`).then(() => undefined);
  }
}
