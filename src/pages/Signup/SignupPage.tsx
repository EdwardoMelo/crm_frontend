import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Link,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { signupSchema, type SignupFormData } from '@components/forms/schemas';
import { AuthService } from '@services/AuthService';
import { getErrorMessage } from '@utils/index';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

export function SignupPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      accountType: 'PESSOA_FISICA',
      nome: '',
      nomeEmpresa: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const accountType = watch('accountType');

  const onSubmit = async (data: SignupFormData) => {
    setLoading(true);
    setError(null);
    try {
      await AuthService.register({
        accountType: data.accountType,
        nome: data.nome,
        nomeEmpresa: data.accountType === 'EMPRESA' ? data.nomeEmpresa : undefined,
        email: data.email,
        password: data.password,
      });
      navigate('/login?registered=1');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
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
        py: 4,
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 480 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main', mb: 0.5 }}>
            Daitx CRM
          </Typography>
          <Typography variant="h6" gutterBottom>
            Criar conta
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Escolha o tipo de conta e comece em minutos.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2.5}>
              <Controller
                name="accountType"
                control={control}
                render={({ field }) => (
                  <ToggleButtonGroup
                    {...field}
                    exclusive
                    fullWidth
                    onChange={(_, value) => value && field.onChange(value)}
                    color="primary"
                  >
                    <ToggleButton value="PESSOA_FISICA">Pessoa física</ToggleButton>
                    <ToggleButton value="EMPRESA">Empresa</ToggleButton>
                  </ToggleButtonGroup>
                )}
              />

              {accountType === 'EMPRESA' && (
                <TextField
                  label="Nome da empresa"
                  fullWidth
                  {...register('nomeEmpresa')}
                  error={!!errors.nomeEmpresa}
                  helperText={errors.nomeEmpresa?.message}
                />
              )}

              <TextField
                label={accountType === 'EMPRESA' ? 'Seu nome (responsável)' : 'Nome completo'}
                fullWidth
                {...register('nome')}
                error={!!errors.nome}
                helperText={errors.nome?.message}
              />

              <TextField
                label="E-mail de acesso"
                type="email"
                fullWidth
                {...register('email')}
                error={!!errors.email}
                helperText={
                  errors.email?.message ??
                  'Este e-mail é para login — não precisa ser o e-mail da empresa.'
                }
              />

              <TextField
                label="Senha"
                type="password"
                fullWidth
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message ?? 'Mínimo de 8 caracteres'}
              />

              <TextField
                label="Confirmar senha"
                type="password"
                fullWidth
                {...register('confirmPassword')}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
              />

              <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
                {loading ? 'Criando conta...' : 'Criar conta'}
              </Button>
            </Stack>
          </form>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
            Já tem conta?{' '}
            <Link component={RouterLink} to="/login">
              Entrar
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
