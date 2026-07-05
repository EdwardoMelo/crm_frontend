import { zodResolver } from '@hookform/resolvers/zod';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormSelect, FormTextField } from '@components/forms/fields';
import { projectSchema, type ProjectFormData } from '@components/forms/schemas';
import type { ClientResponse, ProjectResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';

interface ProjectFormProps {
  clients: ClientResponse[];
  defaultValues?: Partial<ProjectResponse>;
  loading?: boolean;
  onSubmit: (data: ProjectFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { value: 'PLANEJADO' as const, label: 'Planejado' },
  { value: 'EM_ANDAMENTO' as const, label: 'Em andamento' },
  { value: 'PAUSADO' as const, label: 'Pausado' },
  { value: 'CONCLUIDO' as const, label: 'Concluído' },
  { value: 'CANCELADO' as const, label: 'Cancelado' },
];

export function ProjectForm({ clients, defaultValues, loading, onSubmit, onCancel }: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      clienteId: defaultValues?.clienteId ?? undefined,
      budgetId: defaultValues?.budgetId ?? undefined,
      titulo: defaultValues?.titulo ?? '',
      descricao: defaultValues?.descricao ?? '',
      valorTotal: defaultValues?.valorTotal ?? undefined,
      status: defaultValues?.status ?? 'PLANEJADO',
      dataInicio: defaultValues?.dataInicio?.slice(0, 10) ?? '',
      dataFimPrevista: defaultValues?.dataFimPrevista?.slice(0, 10) ?? '',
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
                  label="Cliente (opcional)"
                  value={field.value}
                  onChange={field.onChange}
                  emptyOption="Sem cliente"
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
              label="Valor total"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('valorTotal', { valueAsNumber: true })}
              error={!!errors.valorTotal}
              helperText={errors.valorTotal?.message}
            />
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
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Data início" type="date" {...register('dataInicio')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Previsão de término" type="date" {...register('dataFimPrevista')} />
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
