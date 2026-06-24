import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
  TextField,
  Typography,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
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
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Renovação de <strong>{item.description}</strong>. Um novo contrato será criado e novos
          lançamentos serão gerados no fluxo de caixa.
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Início da vigência"
              type="date"
              fullWidth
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
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('endsOn')}
              error={!!errors.endsOn}
              helperText={errors.endsOn?.message}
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
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={saving}>
          Renovar
        </Button>
      </DialogActions>
    </form>
  );
}
