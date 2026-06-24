import {
  Button,
  DialogActions,
  DialogContent,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { installmentPlanSchema, type InstallmentPlanFormData } from '@components/forms/schemas';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { calculateInstallmentPreviews } from '@utils/installmentCalculation';
import { formatCurrency, formatDate } from '@utils/index';
import { cashFlowTypeLabels } from '@utils/statusLabels';
import { useMemo } from 'react';

interface InstallmentPlanFormProps {
  saving?: boolean;
  clients: { id: number; nome: string }[];
  projects: { id: number; titulo: string }[];
  employees: { id: number; nome: string }[];
  onSubmit: (data: InstallmentPlanFormData) => void;
  onClose: () => void;
}

export function InstallmentPlanForm({
  saving,
  clients,
  projects,
  employees,
  onSubmit,
  onClose,
}: InstallmentPlanFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<InstallmentPlanFormData>({
    resolver: zodResolver(installmentPlanSchema),
    defaultValues: {
      description: '',
      type: 'ENTRADA',
      totalAmount: 0,
      installmentCount: 1,
      interestRatePercent: undefined,
      firstDueDate: '',
      category: '',
    },
  });

  const watched = useWatch({ control });
  const previews = useMemo(
    () =>
      calculateInstallmentPreviews(
        watched.totalAmount ?? 0,
        watched.installmentCount ?? 0,
        watched.firstDueDate ?? '',
        watched.interestRatePercent,
      ),
    [
      watched.totalAmount,
      watched.installmentCount,
      watched.firstDueDate,
      watched.interestRatePercent,
    ],
  );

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
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Tipo</InputLabel>
                  <Select label="Tipo" value={field.value} onChange={field.onChange}>
                    <MenuItem value="ENTRADA">{cashFlowTypeLabels.ENTRADA}</MenuItem>
                    <MenuItem value="SAIDA">{cashFlowTypeLabels.SAIDA}</MenuItem>
                  </Select>
                </FormControl>
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Valor total"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
              {...register('totalAmount', { valueAsNumber: true })}
              error={!!errors.totalAmount}
              helperText={errors.totalAmount?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Parcelas"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { min: 1 } }}
              {...register('installmentCount', { valueAsNumber: true })}
              error={!!errors.installmentCount}
              helperText={errors.installmentCount?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Juros (%)"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
              {...register('interestRatePercent', { valueAsNumber: true })}
              helperText="Opcional"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Primeiro vencimento"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('firstDueDate')}
              error={!!errors.firstDueDate}
              helperText={errors.firstDueDate?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="clientId"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Cliente</InputLabel>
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
                </FormControl>
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="projectId"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Projeto</InputLabel>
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
                </FormControl>
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="employeeId"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Funcionário</InputLabel>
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
                </FormControl>
              )}
            />
          </Grid>
          {previews.length > 0 && (
            <Grid size={12}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Prévia das parcelas
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Vencimento</TableCell>
                    <TableCell align="right">Valor</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {previews.map((row) => (
                    <TableRow key={row.installmentNumber}>
                      <TableCell>{row.installmentNumber}</TableCell>
                      <TableCell>{formatDate(row.dueDate)}</TableCell>
                      <TableCell align="right">{formatCurrency(row.amount)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Grid>
          )}
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={saving || previews.length === 0}>
          Criar parcelamento
        </Button>
      </DialogActions>
    </form>
  );
}
