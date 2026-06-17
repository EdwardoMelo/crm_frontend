import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  DialogActions,
  DialogContent,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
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
      <DialogContent>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth error={!!errors.clienteId}>
              <InputLabel>Cliente</InputLabel>
              <Controller
                name="clienteId"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Cliente" value={field.value ?? ''}>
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
            <TextField
              label="Título"
              fullWidth
              {...register('titulo')}
              error={!!errors.titulo}
              helperText={errors.titulo?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Valor"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
              {...register('valor', { valueAsNumber: true })}
              error={!!errors.valor}
              helperText={errors.valor?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Data de validade"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('dataValidade')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Status">
                    <MenuItem value="RASCUNHO">Rascunho</MenuItem>
                    <MenuItem value="ENVIADO">Enviado</MenuItem>
                    <MenuItem value="APROVADO">Aprovado</MenuItem>
                    <MenuItem value="REPROVADO">Reprovado</MenuItem>
                    <MenuItem value="CANCELADO">Cancelado</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={12}>
            <TextField label="Descrição" fullWidth multiline rows={3} {...register('descricao')} />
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
