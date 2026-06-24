import type { AuthUser } from '@app-types/request';

export function isSystemAdmin(user: AuthUser | null | undefined): boolean {
  return user?.role === 'SYSTEM_ADMIN';
}

export function getDefaultAppPath(
  user: AuthUser | null | undefined,
  impersonating: boolean,
): string {
  if (isSystemAdmin(user) && !impersonating) {
    return '/admin/dashboard';
  }
  return '/dashboard';
}
