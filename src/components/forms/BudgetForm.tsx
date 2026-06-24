import { zodResolver } from '@hookform/resolvers/zod';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormSelect, FormTextField } from '@components/forms/fields';
import { budgetSchema, type BudgetFormData } from '@components/forms/schemas';
import type { BudgetResponse, ClientResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';

interface BudgetFormProps {
  clients: ClientResponse[];
  defaultValues?: Partial<BudgetResponse>;
  loading?: boolean;
  onSubmit: (data: BudgetFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { value: 'RASCUNHO' as const, label: 'Rascunho' },
  { value: 'ENVIADO' as const, label: 'Enviado' },
  { value: 'APROVADO' as const, label: 'Aprovado' },
  { value: 'REPROVADO' as const, label: 'Reprovado' },
  { value: 'CANCELADO' as const, label: 'Cancelado' },
];

export function BudgetForm({ clients, defaultValues, loading, onSubmit, onCancel }: BudgetFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BudgetFormData>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      clienteId: defaultValues?.clienteId ?? undefined,
      titulo: defaultValues?.titulo ?? '',
      descricao: defaultValues?.descricao ?? '',
      valor: defaultValues?.valor ?? undefined,
      status: defaultValues?.status ?? 'RASCUNHO',
      dataValidade: defaultValues?.dataValidade?.slice(0, 10) ?? '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="clienteId"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Cliente"
                  value={field.value}
                  onChange={field.onChange}
                  options={clients.map((c) => ({ value: c.id, label: c.nome }))}
                  error={!!errors.clienteId}
                  helperText={errors.clienteId?.message}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Título"
              {...register('titulo')}
              error={!!errors.titulo}
              helperText={errors.titulo?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Valor"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('valor', { valueAsNumber: true })}
              error={!!errors.valor}
              helperText={errors.valor?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Data de validade" type="date" {...register('dataValidade')} />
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
            <FormTextField label="Descrição" multiline minRows={3} {...register('descricao')} />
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
