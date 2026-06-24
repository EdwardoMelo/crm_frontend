import {
  Button,
  DialogActions,
  DialogContent,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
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
      <DialogContent>
        <Grid container spacing={2}>
          <Grid size={12}>
            <TextField
              label="Descrição"
              fullWidth
              {...register('description')}
              error={!!errors.description}
              helperText={errors.description?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Valor mensal"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
              {...register('amount', { valueAsNumber: true })}
              error={!!errors.amount}
              helperText={errors.amount?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Dia de vencimento"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { min: 1, max: 31 } }}
              {...register('dueDayOfMonth', { valueAsNumber: true })}
              error={!!errors.dueDayOfMonth}
              helperText={errors.dueDayOfMonth?.message ?? 'Dia do mês (1–31)'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Início da vigência"
              type="date"
              fullWidth
              disabled={isEdit}
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('startsOn')}
              error={!!errors.startsOn}
              helperText={errors.startsOn?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Fim da vigência"
              type="date"
              fullWidth
              disabled={isEdit}
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('endsOn')}
              error={!!errors.endsOn}
              helperText={errors.endsOn?.message ?? 'Último mês com lançamentos gerados'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField label="Categoria" fullWidth {...register('category')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Funcionário</InputLabel>
              <Controller
                name="employeeId"
                control={control}
                render={({ field }) => (
                  <Select
                    label="Funcionário"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const raw = String(e.target.value);
                      field.onChange(raw === '' ? undefined : Number(raw));
                    }}
                  >
                    <MenuItem value="">Nenhum</MenuItem>
                    {employees.map((e) => (
                      <MenuItem key={e.id} value={e.id}>
                        {e.nome}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={12}>
            <Controller
              name="active"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={<Switch checked={field.value ?? true} onChange={field.onChange} />}
                  label="Ativo"
                />
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={saving}>
          Salvar
        </Button>
      </DialogActions>
    </form>
  );
}
