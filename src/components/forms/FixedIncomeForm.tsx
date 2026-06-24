import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormSelect, FormSwitch, FormTextField } from '@components/forms/fields';
import { fixedIncomeSchema, type FixedIncomeFormData } from '@components/forms/schemas';
import type { FixedIncomeResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';
import { useEffect } from 'react';

interface FixedIncomeFormProps {
  open: boolean;
  saving?: boolean;
  clients: { id: number; nome: string }[];
  projects: { id: number; titulo: string }[];
  defaultValues?: Partial<FixedIncomeResponse>;
  onSubmit: (data: FixedIncomeFormData) => void;
  onClose: () => void;
}

export function FixedIncomeForm({
  open,
  saving,
  clients,
  projects,
  defaultValues,
  onSubmit,
  onClose,
}: FixedIncomeFormProps) {
  const isEdit = Boolean(defaultValues?.id);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FixedIncomeFormData>({
    resolver: zodResolver(fixedIncomeSchema),
    defaultValues: {
      description: '',
      amount: 0,
      category: '',
      dueDayOfMonth: 5,
      startsOn: '',
      endsOn: '',
      active: true,
      clientId: undefined,
      projectId: undefined,
    },
  });

  useEffect(() => {
    if (!open) return;
    reset({
      description: defaultValues?.description ?? '',
      amount: defaultValues?.amount ?? 0,
      category: defaultValues?.category ?? '',
      dueDayOfMonth: defaultValues?.dueDayOfMonth ?? 5,
      startsOn: defaultValues?.startsOn?.slice(0, 10) ?? '',
      endsOn: defaultValues?.endsOn?.slice(0, 10) ?? '',
      active: defaultValues?.active ?? true,
      clientId: defaultValues?.clientId ?? undefined,
      projectId: defaultValues?.projectId ?? undefined,
    });
  }, [open, defaultValues, reset]);

  if (!open) return null;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2.5}>
          <Grid size={12}>
            <FormTextField
              label="Descrição"
              {...register('description')}
              error={!!errors.description}
              helperText={errors.description?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Valor mensal"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('amount', { valueAsNumber: true })}
              error={!!errors.amount}
              helperText={errors.amount?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Dia de vencimento"
              type="number"
              inputProps={{ min: 1, max: 31 }}
              {...register('dueDayOfMonth', { valueAsNumber: true })}
              error={!!errors.dueDayOfMonth}
              helperText={errors.dueDayOfMonth?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Início da vigência"
              type="date"
              disabled={isEdit}
              {...register('startsOn')}
              error={!!errors.startsOn}
              helperText={errors.startsOn?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Fim da vigência"
              type="date"
              disabled={isEdit}
              {...register('endsOn')}
              error={!!errors.endsOn}
              helperText={errors.endsOn?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="clientId"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Cliente"
                  value={field.value}
                  onChange={field.onChange}
                  emptyOption="Nenhum"
                  options={clients.map((c) => ({ value: c.id, label: c.nome }))}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="projectId"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Projeto"
                  value={field.value}
                  onChange={field.onChange}
                  emptyOption="Nenhum"
                  options={projects.map((p) => ({ value: p.id, label: p.titulo }))}
                />
              )}
            />
          </Grid>
          <Grid size={12}>
            <FormTextField label="Categoria" {...register('category')} />
          </Grid>
          <Grid size={12}>
            <Controller
              name="active"
              control={control}
              render={({ field }) => (
                <FormSwitch
                  label="Ativo"
                  checked={field.value ?? true}
                  onChange={field.onChange}
                />
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={saving}>
          Salvar
        </Button>
      </DialogActions>
    </form>
  );
}
