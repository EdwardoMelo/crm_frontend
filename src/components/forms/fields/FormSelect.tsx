import {
  FormControl,
  FormHelperText,
  FormLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from '@mui/material';
import { formHelperSx, formLabelSx, formSelectMenuProps, formSelectSx } from './formFieldStyles';

export interface FormSelectOption<T extends string | number = string | number> {
  value: T;
  label: string;
}

export interface FormSelectProps<T extends string | number = string | number> {
  label: string;
  value: T | undefined;
  onChange: (value: T | undefined) => void;
  options: FormSelectOption<T>[];
  emptyOption?: string;
  error?: boolean;
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  id?: string;
}

export function FormSelect<T extends string | number = string | number>({
  label,
  value,
  onChange,
  options,
  emptyOption,
  error,
  helperText,
  required,
  fullWidth = true,
  disabled,
  id,
}: FormSelectProps<T>) {
  const selectId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  const handleChange = (event: SelectChangeEvent<T | ''>) => {
    const raw = event.target.value;
    if (raw === '') {
      onChange(undefined);
      return;
    }
    const sample = options[0]?.value;
    onChange((typeof sample === 'number' ? Number(raw) : raw) as T);
  };

  return (
    <FormControl fullWidth={fullWidth} error={error} required={required} disabled={disabled}>
      <FormLabel htmlFor={selectId} sx={formLabelSx}>
        {label}
      </FormLabel>
      <Select<T | ''>
        id={selectId}
        value={(value ?? '') as T | ''}
        onChange={handleChange}
        displayEmpty={Boolean(emptyOption)}
        sx={formSelectSx}
        MenuProps={formSelectMenuProps}
      >
        {emptyOption ? (
          <MenuItem value="">
            <em>{emptyOption}</em>
          </MenuItem>
        ) : null}
        {options.map((option) => (
          <MenuItem key={String(option.value)} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {helperText ? <FormHelperText sx={formHelperSx}>{helperText}</FormHelperText> : null}
    </FormControl>
  );
}
