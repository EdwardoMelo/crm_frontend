import { Box, CircularProgress } from '@mui/material';
import { fetchMe } from '@store/slices/auth/authThunks';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { getDefaultAppPath, isSystemAdmin } from '@utils/authRouting';
import { useEffect, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

export function AuthInitializer({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const { token, initialized } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (token && !initialized) {
      void dispatch(fetchMe());
    }
  }, [dispatch, token, initialized]);

  if (token && !initialized) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { token, initialized } = useAppSelector((state) => state.auth);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!initialized) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}

export function SystemAdminRoute({ children }: { children: ReactNode }) {
  const { token, user, initialized } = useAppSelector((state) => state.auth);
  const { active: impersonating } = useAppSelector((state) => state.impersonation);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!initialized) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!isSystemAdmin(user)) {
    return <Navigate to="/dashboard" replace />;
  }

  if (impersonating) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export function TenantAppRoute({ children }: { children: ReactNode }) {
  const { token, user, initialized } = useAppSelector((state) => state.auth);
  const { active: impersonating } = useAppSelector((state) => state.impersonation);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!initialized) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isSystemAdmin(user) && !impersonating) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
}

/** Rotas de visitante: redireciona para o app se já autenticado */
export function GuestOnlyRoute({ children }: { children: ReactNode }) {
  const { token, user, initialized } = useAppSelector((state) => state.auth);
  const { active: impersonating } = useAppSelector((state) => state.impersonation);

  if (token && initialized) {
    return <Navigate to={getDefaultAppPath(user, !!impersonating)} replace />;
  }

  if (token && !initialized) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}

/** Landing na raiz: visitantes veem a página; autenticados vão ao app */
export function PublicHomeRoute({ children }: { children: ReactNode }) {
  const { token, user, initialized } = useAppSelector((state) => state.auth);
  const { active: impersonating } = useAppSelector((state) => state.impersonation);

  if (token && initialized) {
    return <Navigate to={getDefaultAppPath(user, !!impersonating)} replace />;
  }

  if (token && !initialized) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}
