import { Grid, Typography } from '@mui/material';
import { FormSegmentedControl, FormTextField } from '@components/forms/fields';
import { formatDate } from '@utils/index';
import {
  VIGENCY_PRESET_OPTIONS,
  type VigencyPreset,
} from '@utils/vigencyPresets';

export interface FormInstallmentSchedulePresetControlProps {
  preset: VigencyPreset;
  onPresetChange: (preset: VigencyPreset) => void;
  installmentCount: number;
  firstDueDate: string;
  onInstallmentCountChange: (value: number) => void;
  onFirstDueDateChange: (value: string) => void;
  installmentCountError?: string;
  firstDueDateError?: string;
}

export function FormInstallmentSchedulePresetControl({
  preset,
  onPresetChange,
  installmentCount,
  firstDueDate,
  onInstallmentCountChange,
  onFirstDueDateChange,
  installmentCountError,
  firstDueDateError,
}: FormInstallmentSchedulePresetControlProps) {
  return (
    <Grid container spacing={2.5}>
      <Grid size={12}>
        <FormSegmentedControl
          label="Prazo do parcelamento"
          value={preset}
          onChange={onPresetChange}
          options={VIGENCY_PRESET_OPTIONS}
          helperText="Parcelas mensais; o primeiro vencimento é hoje no cadastro"
        />
      </Grid>
      {preset !== 'custom' && firstDueDate ? (
        <Grid size={12}>
          <Typography variant="body2" color="text.secondary">
            {installmentCount} parcela{installmentCount === 1 ? '' : 's'} mensais, primeira em{' '}
            {formatDate(firstDueDate)}
          </Typography>
        </Grid>
      ) : null}
      {preset === 'custom' ? (
        <>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Parcelas"
              type="number"
              inputProps={{ min: 1 }}
              value={installmentCount || ''}
              onChange={(event) => onInstallmentCountChange(Number(event.target.value))}
              error={!!installmentCountError}
              helperText={installmentCountError}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Primeiro vencimento"
              type="date"
              value={firstDueDate}
              onChange={(event) => onFirstDueDateChange(event.target.value)}
              error={!!firstDueDateError}
              helperText={firstDueDateError}
            />
          </Grid>
        </>
      ) : null}
    </Grid>
  );
}
