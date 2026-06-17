import { zodResolver } from '@hookform/resolvers/zod';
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
import { employeeSchema, type EmployeeFormData } from '@components/forms/schemas';
import type { EmployeeResponse } from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';

interface EmployeeFormProps {
  defaultValues?: Partial<EmployeeResponse>;
  loading?: boolean;
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
}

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
      <DialogContent>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Nome"
              fullWidth
              {...register('nome')}
              error={!!errors.nome}
              helperText={errors.nome?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="E-mail"
              fullWidth
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField label="Telefone" fullWidth {...register('telefone')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField label="Cargo" fullWidth {...register('cargo')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth error={!!errors.tipoContratacao}>
              <InputLabel>Tipo de contratação</InputLabel>
              <Controller
                name="tipoContratacao"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Tipo de contratação">
                    <MenuItem value="CLT">CLT</MenuItem>
                    <MenuItem value="PJ">PJ</MenuItem>
                    <MenuItem value="FREELANCER">Freelancer</MenuItem>
                    <MenuItem value="PARCEIRO">Parceiro</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Salário base"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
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
                <FormControlLabel
                  control={<Switch checked={field.value ?? true} onChange={field.onChange} />}
                  label="Ativo"
                />
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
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
