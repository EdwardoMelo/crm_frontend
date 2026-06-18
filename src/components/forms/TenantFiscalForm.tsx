import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { tenantFiscalSchema, type TenantFiscalFormData } from '@components/forms/schemas';
import type { TenantFiscalInfoResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';

const regimeOptions = [
  { value: 'SIMPLES_NACIONAL', label: 'Simples Nacional' },
  { value: 'LUCRO_PRESUMIDO', label: 'Lucro Presumido' },
  { value: 'LUCRO_REAL', label: 'Lucro Real' },
  { value: 'MEI', label: 'MEI' },
] as const;

const UF_OPTIONS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

interface TenantFiscalFormProps {
  defaultValues?: TenantFiscalInfoResponse | null;
  loading?: boolean;
  onSubmit: (data: TenantFiscalFormData) => void;
}

function toFormDefaults(data?: TenantFiscalInfoResponse | null): TenantFiscalFormData {
  return {
    razaoSocial: data?.razaoSocial ?? '',
    nomeFantasia: data?.nomeFantasia ?? '',
    cnpj: data?.cnpj ?? '',
    inscricaoEstadual: data?.inscricaoEstadual ?? '',
    inscricaoMunicipal: data?.inscricaoMunicipal ?? '',
    regimeTributario: data?.regimeTributario ?? '',
    cnaePrincipal: data?.cnaePrincipal ?? '',
    emailFiscal: data?.emailFiscal ?? '',
    telefone: data?.telefone ?? '',
    logradouro: data?.logradouro ?? '',
    numero: data?.numero ?? '',
    complemento: data?.complemento ?? '',
    bairro: data?.bairro ?? '',
    cep: data?.cep ?? '',
    cidade: data?.cidade ?? '',
    uf: data?.uf ?? '',
    codigoIbgeMunicipio: data?.codigoIbgeMunicipio ?? '',
  };
}

export function TenantFiscalForm({ defaultValues, loading, onSubmit }: TenantFiscalFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TenantFiscalFormData>({
    resolver: zodResolver(tenantFiscalSchema),
    defaultValues: toFormDefaults(defaultValues),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            Identificação
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Razão social"
                fullWidth
                required
                {...register('razaoSocial')}
                error={!!errors.razaoSocial}
                helperText={errors.razaoSocial?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Nome fantasia" fullWidth {...register('nomeFantasia')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                label="CNPJ"
                fullWidth
                required
                placeholder="Somente números"
                {...register('cnpj')}
                error={!!errors.cnpj}
                helperText={errors.cnpj?.message ?? '14 dígitos, sem pontuação'}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField label="Inscrição estadual" fullWidth {...register('inscricaoEstadual')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField label="Inscrição municipal" fullWidth {...register('inscricaoMunicipal')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Controller
                name="regimeTributario"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Regime tributário</InputLabel>
                    <Select {...field} label="Regime tributário" value={field.value ?? ''}>
                      <MenuItem value="">
                        <em>Selecione</em>
                      </MenuItem>
                      {regimeOptions.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                label="CNAE principal"
                fullWidth
                placeholder="Ex: 6201501"
                {...register('cnaePrincipal')}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                label="E-mail fiscal"
                fullWidth
                {...register('emailFiscal')}
                error={!!errors.emailFiscal}
                helperText={errors.emailFiscal?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField label="Telefone" fullWidth {...register('telefone')} />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            Endereço fiscal
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 8 }}>
              <TextField label="Logradouro" fullWidth {...register('logradouro')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField label="Número" fullWidth {...register('numero')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField label="Complemento" fullWidth {...register('complemento')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField label="Bairro" fullWidth {...register('bairro')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                label="CEP"
                fullWidth
                placeholder="Somente números"
                {...register('cep')}
                error={!!errors.cep}
                helperText={errors.cep?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <TextField label="Cidade" fullWidth {...register('cidade')} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                name="uf"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.uf}>
                    <InputLabel>UF</InputLabel>
                    <Select {...field} label="UF" value={field.value ?? ''}>
                      <MenuItem value="">
                        <em>UF</em>
                      </MenuItem>
                      {UF_OPTIONS.map((uf) => (
                        <MenuItem key={uf} value={uf}>
                          {uf}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                label="Código IBGE do município"
                fullWidth
                placeholder="7 dígitos"
                {...register('codigoIbgeMunicipio')}
                error={!!errors.codigoIbgeMunicipio}
                helperText={errors.codigoIbgeMunicipio?.message}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button type="submit" variant="contained" size="large" disabled={loading}>
          Salvar dados fiscais
        </Button>
      </Box>
    </form>
  );
}
