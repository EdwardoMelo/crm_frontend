import { Box, FormControl, FormLabel, Switch } from '@mui/material';
import { formLabelSx, formSwitchRowSx } from './formFieldStyles';

export interface FormSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  fullWidth?: boolean;
}

export function FormSwitch({
  label,
  checked,
  onChange,
  disabled,
  fullWidth = true,
}: FormSwitchProps) {
  return (
    <FormControl fullWidth={fullWidth} disabled={disabled}>
      <Box sx={formSwitchRowSx}>
        <FormLabel sx={{ ...formLabelSx, mb: 0 }}>{label}</FormLabel>
        <Switch
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          color="primary"
        />
      </Box>
    </FormControl>
  );
}
