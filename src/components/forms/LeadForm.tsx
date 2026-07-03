import { zodResolver } from '@hookform/resolvers/zod';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormSelect, FormTextField } from '@components/forms/fields';
import { leadSchema, type LeadFormData } from '@components/forms/schemas';
import type { LeadResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';

interface LeadFormProps {
  defaultValues?: Partial<LeadResponse>;
  loading?: boolean;
  onSubmit: (data: LeadFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { value: 'NOVO' as const, label: 'Novo' },
  { value: 'EM_CONTATO' as const, label: 'Em contato' },
  { value: 'QUALIFICADO' as const, label: 'Qualificado' },
  { value: 'PERDIDO' as const, label: 'Perdido' },
];

export function LeadForm({ defaultValues, loading, onSubmit, onCancel }: LeadFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      nome: defaultValues?.nome ?? '',
      email: defaultValues?.email ?? '',
      telefone: defaultValues?.telefone ?? '',
      empresa: defaultValues?.empresa ?? '',
      origem: defaultValues?.origem ?? '',
      observacoes: defaultValues?.observacoes ?? '',
      status: defaultValues?.status ?? 'NOVO',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Nome"
              {...register('nome')}
              error={!!errors.nome}
              helperText={errors.nome?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="E-mail"
              type="email"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Telefone" {...register('telefone')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Empresa" {...register('empresa')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Origem" {...register('origem')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Status"
                  value={field.value}
                  onChange={field.onChange}
                  options={statusOptions}
                />
              )}
            />
          </Grid>
          <Grid size={12}>
            <FormTextField
              label="Observações"
              multiline
              minRows={3}
              {...register('observacoes')}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" variant="contained" disabled={loading}>
          Salvar
        </Button>
      </DialogActions>
    </form>
  );
}
