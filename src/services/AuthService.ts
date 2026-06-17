import { api } from '@api/api';
import type { LoginRequest } from '@app-types/request';
import type { AuthResponse, MeResponse } from '@app-types/response';

export class AuthService {
  static login(payload: LoginRequest): Promise<AuthResponse> {
    return api.post<AuthResponse>('/auth/login', payload).then((r) => r.data);
  }

  static me(): Promise<MeResponse> {
    return api.get<MeResponse>('/auth/me').then((r) => r.data);
  }
}
