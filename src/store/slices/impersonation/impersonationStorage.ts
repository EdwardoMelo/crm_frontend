export const IMPERSONATION_STORAGE_KEY = 'crm_impersonation';

export interface ImpersonationState {
  tenantId: number;
  tenantNome: string;
}

export function readImpersonationFromStorage(): ImpersonationState | null {
  try {
    const raw = sessionStorage.getItem(IMPERSONATION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ImpersonationState;
    if (!parsed?.tenantId || !parsed?.tenantNome) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeImpersonationToStorage(state: ImpersonationState | null): void {
  if (!state) {
    sessionStorage.removeItem(IMPERSONATION_STORAGE_KEY);
    return;
  }
  sessionStorage.setItem(IMPERSONATION_STORAGE_KEY, JSON.stringify(state));
}
