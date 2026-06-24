import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Card, CardContent, Grid, Typography } from '@mui/material';
import { FormSelect, FormTextField } from '@components/forms/fields';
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
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormTextField
                label="Razão social"
                required
                {...register('razaoSocial')}
                error={!!errors.razaoSocial}
                helperText={errors.razaoSocial?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormTextField label="Nome fantasia" {...register('nomeFantasia')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="CNPJ"
                required
                placeholder="Somente números"
                {...register('cnpj')}
                error={!!errors.cnpj}
                helperText={errors.cnpj?.message ?? '14 dígitos, sem pontuação'}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Inscrição estadual" {...register('inscricaoEstadual')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Inscrição municipal" {...register('inscricaoMunicipal')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Controller
                name="regimeTributario"
                control={control}
                render={({ field }) => (
                  <FormSelect
                    label="Regime tributário"
                    value={field.value || undefined}
                    onChange={(value) => field.onChange(value ?? '')}
                    emptyOption="Selecione"
                    options={regimeOptions.map((opt) => ({ value: opt.value, label: opt.label }))}
                  />
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="CNAE principal"
                placeholder="Ex: 6201501"
                {...register('cnaePrincipal')}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="E-mail fiscal"
                type="email"
                {...register('emailFiscal')}
                error={!!errors.emailFiscal}
                helperText={errors.emailFiscal?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Telefone" {...register('telefone')} />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            Endereço fiscal
          </Typography>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 8 }}>
              <FormTextField label="Logradouro" {...register('logradouro')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Número" {...register('numero')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Complemento" {...register('complemento')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Bairro" {...register('bairro')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="CEP"
                placeholder="Somente números"
                {...register('cep')}
                error={!!errors.cep}
                helperText={errors.cep?.message}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <FormTextField label="Cidade" {...register('cidade')} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                name="uf"
                control={control}
                render={({ field }) => (
                  <FormSelect
                    label="UF"
                    value={field.value || undefined}
                    onChange={(value) => field.onChange(value ?? '')}
                    emptyOption="UF"
                    options={UF_OPTIONS.map((uf) => ({ value: uf, label: uf }))}
                    error={!!errors.uf}
                    helperText={errors.uf?.message}
                  />
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="Código IBGE do município"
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
