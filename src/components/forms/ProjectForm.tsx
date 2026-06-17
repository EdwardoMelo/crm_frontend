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
              label="Valor total"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
              {...register('valorTotal', { valueAsNumber: true })}
              error={!!errors.valorTotal}
              helperText={errors.valorTotal?.message}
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
                    <MenuItem value="PLANEJADO">Planejado</MenuItem>
                    <MenuItem value="EM_ANDAMENTO">Em andamento</MenuItem>
                    <MenuItem value="PAUSADO">Pausado</MenuItem>
                    <MenuItem value="CONCLUIDO">Concluído</MenuItem>
                    <MenuItem value="CANCELADO">Cancelado</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Data início"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('dataInicio')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Previsão de término"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('dataFimPrevista')}
            />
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
