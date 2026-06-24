import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  FormSegmentedControl,
  FormSelect,
  FormTextField,
} from '@components/forms/fields';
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
  onSubmit: (data: InstallmentPlanFormData) => void;
  onClose: () => void;
}

const typeOptions = [
  { value: 'ENTRADA' as const, label: cashFlowTypeLabels.ENTRADA },
  { value: 'SAIDA' as const, label: cashFlowTypeLabels.SAIDA },
];

export function InstallmentPlanForm({
  saving,
  clients,
  projects,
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
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <FormSegmentedControl
                  label="Tipo"
                  value={field.value}
                  onChange={field.onChange}
                  options={typeOptions}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Valor total"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('totalAmount', { valueAsNumber: true })}
              error={!!errors.totalAmount}
              helperText={errors.totalAmount?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormTextField
              label="Parcelas"
              type="number"
              inputProps={{ min: 1 }}
              {...register('installmentCount', { valueAsNumber: true })}
              error={!!errors.installmentCount}
              helperText={errors.installmentCount?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormTextField
              label="Juros (%)"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('interestRatePercent', { valueAsNumber: true })}
              helperText="Opcional"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormTextField
              label="Primeiro vencimento"
              type="date"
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
          <Grid size={{ xs: 12, sm: 4 }}>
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
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={saving || previews.length === 0}>
          Criar parcelamento
        </Button>
      </DialogActions>
    </form>
  );
}
