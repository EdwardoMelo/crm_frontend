import { zodResolver } from '@hookform/resolvers/zod';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import {
  FormSegmentedControl,
  FormSwitch,
  FormTextField,
} from '@components/forms/fields';
import { employeeSchema, type EmployeeFormData } from '@components/forms/schemas';
import type { EmployeeResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';

interface EmployeeFormProps {
  defaultValues?: Partial<EmployeeResponse>;
  loading?: boolean;
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
}

const contractTypeOptions = [
  { value: 'CLT' as const, label: 'CLT' },
  { value: 'PJ' as const, label: 'PJ' },
  { value: 'FREELANCER' as const, label: 'Freelancer' },
  { value: 'PARCEIRO' as const, label: 'Parceiro' },
];

export function EmployeeForm({ defaultValues, loading, onSubmit, onCancel }: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      nome: defaultValues?.nome ?? '',
      email: defaultValues?.email ?? '',
      telefone: defaultValues?.telefone ?? '',
      cargo: defaultValues?.cargo ?? '',
      tipoContratacao: defaultValues?.tipoContratacao ?? 'CLT',
      salarioBase: defaultValues?.salarioBase ?? undefined,
      ativo: defaultValues?.ativo ?? true,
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
            <FormTextField label="Cargo" {...register('cargo')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="tipoContratacao"
              control={control}
              render={({ field }) => (
                <FormSegmentedControl
                  label="Tipo de contratação"
                  value={field.value}
                  onChange={field.onChange}
                  options={contractTypeOptions}
                  error={!!errors.tipoContratacao}
                  helperText={errors.tipoContratacao?.message}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Salário base"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('salarioBase', { valueAsNumber: true })}
              error={!!errors.salarioBase}
              helperText={errors.salarioBase?.message}
            />
          </Grid>
          <Grid size={12}>
            <Controller
              name="ativo"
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
