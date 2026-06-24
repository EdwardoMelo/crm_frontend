import { Box, FormControl, FormHelperText, FormLabel } from '@mui/material';
import {
  formHelperSx,
  formLabelSx,
  formSegmentedContainerSx,
  formSegmentedOptionSx,
} from './formFieldStyles';

export interface FormSegmentedOption<T extends string = string> {
  value: T;
  label: string;
}

export interface FormSegmentedControlProps<T extends string = string> {
  label?: string;
  value: T;
  onChange: (value: T) => void;
  options: FormSegmentedOption<T>[];
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

export function FormSegmentedControl<T extends string = string>({
  label,
  value,
  onChange,
  options,
  error,
  helperText,
  fullWidth = true,
  disabled,
}: FormSegmentedControlProps<T>) {
  return (
    <FormControl fullWidth={fullWidth} error={error} disabled={disabled}>
      {label ? <FormLabel sx={formLabelSx}>{label}</FormLabel> : null}
      <Box
        role="radiogroup"
        aria-label={label}
        sx={{
          ...formSegmentedContainerSx,
          ...(error ? { borderColor: '#FECACA', bgcolor: '#FEF2F2' } : {}),
        }}
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Box
              key={option.value}
              component="button"
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(option.value)}
              sx={formSegmentedOptionSx(selected)}
            >
              {option.label}
            </Box>
          );
        })}
      </Box>
      {helperText ? <FormHelperText sx={formHelperSx}>{helperText}</FormHelperText> : null}
    </FormControl>
  );
}
