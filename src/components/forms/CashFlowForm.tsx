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
import { cashFlowSchema, type CashFlowFormData } from '@components/forms/schemas';
import type {
  CashFlowResponse,
  ClientResponse,
  EmployeeResponse,
  ProjectResponse,
} from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';

interface CashFlowFormProps {
  clients: ClientResponse[];
  projects: ProjectResponse[];
  employees: EmployeeResponse[];
  defaultValues?: Partial<CashFlowResponse>;
  loading?: boolean;
  onSubmit: (data: CashFlowFormData) => void;
  onCancel: () => void;
}

export function CashFlowForm({
  clients,
  projects,
  employees,
  defaultValues,
  loading,
  onSubmit,
  onCancel,
}: CashFlowFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CashFlowFormData>({
    resolver: zodResolver(cashFlowSchema),
    defaultValues: {
      descricao: defaultValues?.descricao ?? '',
      valor: defaultValues?.valor ?? undefined,
      tipo: defaultValues?.tipo ?? 'ENTRADA',
      status: defaultValues?.status ?? 'PENDENTE',
      dataCompetencia: defaultValues?.dataCompetencia?.slice(0, 10) ?? '',
      dataPagamento: defaultValues?.dataPagamento?.slice(0, 10) ?? '',
      categoria: defaultValues?.categoria ?? '',
      projectId: defaultValues?.projectId ?? undefined,
      clientId: defaultValues?.clientId ?? undefined,
      employeeId: defaultValues?.employeeId ?? undefined,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid size={12}>
            <TextField
              label="Descrição"
              fullWidth
              {...register('descricao')}
              error={!!errors.descricao}
              helperText={errors.descricao?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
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
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth error={!!errors.tipo}>
              <InputLabel>Tipo</InputLabel>
              <Controller
                name="tipo"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Tipo">
                    <MenuItem value="ENTRADA">Entrada</MenuItem>
                    <MenuItem value="SAIDA">Saída</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Status">
                    <MenuItem value="PENDENTE">Pendente</MenuItem>
                    <MenuItem value="PAGO">Pago</MenuItem>
                    <MenuItem value="CANCELADO">Cancelado</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Data competência"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('dataCompetencia')}
              error={!!errors.dataCompetencia}
              helperText={errors.dataCompetencia?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Data pagamento"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('dataPagamento')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField label="Categoria" fullWidth {...register('categoria')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Projeto</InputLabel>
              <Controller
                name="projectId"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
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
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Cliente</InputLabel>
              <Controller
                name="clientId"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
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
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Funcionário</InputLabel>
              <Controller
                name="employeeId"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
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
