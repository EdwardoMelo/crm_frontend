import {
  FormControl,
  FormHelperText,
  FormLabel,
  OutlinedInput,
  type OutlinedInputProps,
} from '@mui/material';
import { forwardRef } from 'react';
import { formHelperSx, formInputSx, formLabelSx } from './formFieldStyles';

export interface FormTextFieldProps extends Omit<OutlinedInputProps, 'error'> {
  label: string;
  helperText?: string;
  error?: boolean;
}

export const FormTextField = forwardRef<HTMLInputElement, FormTextFieldProps>(
  function FormTextField(
    {
      label,
      helperText,
      error,
      required,
      fullWidth = true,
      multiline,
      rows,
      minRows,
      maxRows,
      id,
      name,
      ...inputProps
    },
    ref,
  ) {
    const inputId = id ?? name;

    return (
      <FormControl fullWidth={fullWidth} error={error} required={required}>
        <FormLabel htmlFor={inputId} sx={formLabelSx}>
          {label}
        </FormLabel>
        <OutlinedInput
          id={inputId}
          name={name}
          inputRef={ref}
          multiline={multiline}
          rows={rows}
          minRows={minRows}
          maxRows={maxRows}
          notched={false}
          sx={formInputSx}
          {...inputProps}
        />
        {helperText ? (
          <FormHelperText sx={formHelperSx}>{helperText}</FormHelperText>
        ) : null}
      </FormControl>
    );
  },
);
