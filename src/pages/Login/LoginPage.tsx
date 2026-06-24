import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Link,
  TextField,
  Typography,
} from '@mui/material';
import { loginSchema, type LoginFormData } from '@components/forms/schemas';
import { login } from '@store/slices/auth/authThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { getDefaultAppPath } from '@utils/authRouting';
import { useForm } from 'react-hook-form';
import { Link as RouterLink, Navigate, useNavigate, useSearchParams } from 'react-router-dom';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { token, user, initialized, loading, error } = useAppSelector((state) => state.auth);
  const { active: impersonating } = useAppSelector((state) => state.impersonation);
  const registered = searchParams.get('registered') === '1';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  if (token && initialized && user) {
    return <Navigate to={getDefaultAppPath(user, !!impersonating)} replace />;
  }

  const onSubmit = async (data: LoginFormData) => {
    const result = await dispatch(login(data));
    if (login.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Login realizado com sucesso', severity: 'success' }));
      navigate(getDefaultAppPath(result.payload.user, false));
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 2,
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 420 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            CRM Financeiro
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Acesse sua conta para continuar
          </Typography>

          {registered && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Conta criada com sucesso! Faça login para continuar.
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="E-mail"
                type="email"
                fullWidth
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
              <TextField
                label="Senha"
                type="password"
                fullWidth
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
              />
              <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </Box>
          </form>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
            Não tem conta?{' '}
            <Link component={RouterLink} to="/cadastro">
              Criar conta grátis
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
