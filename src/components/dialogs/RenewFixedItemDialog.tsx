import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
  Typography,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormTextField } from '@components/forms/fields';
import { renewFixedItemSchema, type RenewFixedItemFormData } from '@components/forms/schemas';
import type { FixedExpenseResponse, FixedIncomeResponse } from '@app-types/response';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

type RenewableItem = FixedExpenseResponse | FixedIncomeResponse;

interface RenewFixedItemDialogProps {
  item: RenewableItem | null;
  saving?: boolean;
  onSubmit: (data: RenewFixedItemFormData) => void;
  onClose: () => void;
}

function suggestStartsOn(endsOn: string): string {
  const end = new Date(endsOn.slice(0, 10));
  end.setDate(end.getDate() + 1);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const suggested = end > today ? end : today;
  return suggested.toISOString().slice(0, 10);
}

export function RenewFixedItemDialog({
  item,
  saving,
  onSubmit,
  onClose,
}: RenewFixedItemDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RenewFixedItemFormData>({
    resolver: zodResolver(renewFixedItemSchema),
  });

  useEffect(() => {
    if (!item) return;
    const startsOn = suggestStartsOn(item.endsOn);
    const end = new Date(startsOn);
    end.setFullYear(end.getFullYear() + 1);
    reset({
      startsOn,
      endsOn: end.toISOString().slice(0, 10),
      amount: item.amount,
      dueDayOfMonth: item.dueDayOfMonth,
    });
  }, [item, reset]);

  if (!item) return null;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent sx={{ pt: 1 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Renovação de <strong>{item.description}</strong>. Um novo contrato será criado e novos
          lançamentos serão gerados no fluxo de caixa.
        </Typography>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Início da vigência"
              type="date"
              {...register('startsOn')}
              error={!!errors.startsOn}
              helperText={errors.startsOn?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Fim da vigência"
              type="date"
              {...register('endsOn')}
              error={!!errors.endsOn}
              helperText={errors.endsOn?.message}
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
              helperText={errors.dueDayOfMonth?.message}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={saving}>
          Renovar
        </Button>
      </DialogActions>
    </form>
  );
}
