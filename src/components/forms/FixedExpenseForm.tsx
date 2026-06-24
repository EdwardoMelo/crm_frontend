import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormSelect, FormSwitch, FormTextField } from '@components/forms/fields';
import { fixedExpenseSchema, type FixedExpenseFormData } from '@components/forms/schemas';
import type { FixedExpenseResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';
import { useEffect } from 'react';

interface FixedExpenseFormProps {
  open: boolean;
  saving?: boolean;
  employees: { id: number; nome: string }[];
  defaultValues?: Partial<FixedExpenseResponse>;
  onSubmit: (data: FixedExpenseFormData) => void;
  onClose: () => void;
}

export function FixedExpenseForm({
  open,
  saving,
  employees,
  defaultValues,
  onSubmit,
  onClose,
}: FixedExpenseFormProps) {
  const isEdit = Boolean(defaultValues?.id);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FixedExpenseFormData>({
    resolver: zodResolver(fixedExpenseSchema),
    defaultValues: {
      description: '',
      amount: 0,
      category: '',
      dueDayOfMonth: 5,
      startsOn: '',
      endsOn: '',
      active: true,
      employeeId: undefined,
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
      employeeId: defaultValues?.employeeId ?? undefined,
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
              helperText={errors.dueDayOfMonth?.message ?? 'Dia do mês (1–31)'}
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
              helperText={errors.endsOn?.message ?? 'Último mês com lançamentos gerados'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Categoria" {...register('category')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="employeeId"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Funcionário"
                  value={field.value}
                  onChange={field.onChange}
                  emptyOption="Nenhum"
                  options={employees.map((e) => ({ value: e.id, label: e.nome }))}
                />
              )}
            />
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
