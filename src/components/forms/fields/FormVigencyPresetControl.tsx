import { Grid, Typography } from '@mui/material';
import { FormSegmentedControl, FormTextField } from '@components/forms/fields';
import { formatDate } from '@utils/index';
import {
  VIGENCY_PRESET_OPTIONS,
  type VigencyPreset,
} from '@utils/vigencyPresets';

export interface FormVigencyPresetControlProps {
  preset: VigencyPreset;
  onPresetChange: (preset: VigencyPreset) => void;
  startsOn: string;
  endsOn: string;
  onStartsOnChange: (value: string) => void;
  onEndsOnChange: (value: string) => void;
  startsOnError?: string;
  endsOnError?: string;
  readOnly?: boolean;
}

export function FormVigencyPresetControl({
  preset,
  onPresetChange,
  startsOn,
  endsOn,
  onStartsOnChange,
  onEndsOnChange,
  startsOnError,
  endsOnError,
  readOnly,
}: FormVigencyPresetControlProps) {
  if (readOnly) {
    return (
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormTextField
            label="Início da vigência"
            type="date"
            value={startsOn}
            disabled
            onChange={() => undefined}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormTextField
            label="Fim da vigência"
            type="date"
            value={endsOn}
            disabled
            onChange={() => undefined}
            helperText="Último mês com lançamentos gerados"
          />
        </Grid>
      </Grid>
    );
  }

  return (
    <Grid container spacing={2.5}>
      <Grid size={12}>
        <FormSegmentedControl
          label="Período de vigência"
          value={preset}
          onChange={onPresetChange}
          options={VIGENCY_PRESET_OPTIONS}
          helperText="O início é sempre a data de hoje no cadastro"
        />
      </Grid>
      {preset !== 'custom' && startsOn && endsOn ? (
        <Grid size={12}>
          <Typography variant="body2" color="text.secondary">
            Vigência de {formatDate(startsOn)} até {formatDate(endsOn)}
          </Typography>
        </Grid>
      ) : null}
      {preset === 'custom' ? (
        <>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Início da vigência"
              type="date"
              value={startsOn}
              onChange={(event) => onStartsOnChange(event.target.value)}
              error={!!startsOnError}
              helperText={startsOnError}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Fim da vigência"
              type="date"
              value={endsOn}
              onChange={(event) => onEndsOnChange(event.target.value)}
              error={!!endsOnError}
              helperText={endsOnError ?? 'Último mês com lançamentos gerados'}
            />
          </Grid>
        </>
      ) : null}
    </Grid>
  );
}
