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
              helperText={errors.dueDayOfMonth?.message}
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
              helperText={errors.endsOn?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Cliente</InputLabel>
              <Controller
                name="clientId"
                control={control}
                render={({ field }) => (
                  <Select
                    label="Cliente"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const raw = String(e.target.value);
                      field.onChange(raw === '' ? undefined : Number(raw));
                    }}
                  >
                    <MenuItem value="">Nenhum</MenuItem>
                    {clients.map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.nome}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Projeto</InputLabel>
              <Controller
                name="projectId"
                control={control}
                render={({ field }) => (
                  <Select
                    label="Projeto"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const raw = String(e.target.value);
                      field.onChange(raw === '' ? undefined : Number(raw));
                    }}
                  >
                    <MenuItem value="">Nenhum</MenuItem>
                    {projects.map((p) => (
                      <MenuItem key={p.id} value={p.id}>
                        {p.titulo}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={12}>
            <TextField label="Categoria" fullWidth {...register('category')} />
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
