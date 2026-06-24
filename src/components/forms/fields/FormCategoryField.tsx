import {
  Autocomplete,
  FormControl,
  FormHelperText,
  FormLabel,
  TextField,
  type SxProps,
  type Theme,
} from '@mui/material';
import {
  type CategoryInferenceContext,
  CATEGORY_PLACEHOLDERS,
  buildCategoryOptions,
} from '@utils/cashFlowCategories';
import { useMemo } from 'react';
import { formHelperSx, formInputSx, formLabelSx } from './formFieldStyles';

export interface FormCategoryFieldProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  flowType: CategoryInferenceContext['flowType'];
  tenantCategories: string[];
  inference?: CategoryInferenceContext;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  id?: string;
}

export function FormCategoryField({
  label = 'Categoria',
  value,
  onChange,
  flowType,
  tenantCategories,
  inference,
  error,
  helperText = 'Usada nos relatórios por tipo de movimentação',
  disabled,
  id,
}: FormCategoryFieldProps) {
  const inputId = id ?? 'category';
  const options = useMemo(
    () => buildCategoryOptions(flowType, tenantCategories, inference),
    [flowType, tenantCategories, inference],
  );

  return (
    <FormControl fullWidth error={error} disabled={disabled}>
      <FormLabel htmlFor={inputId} sx={formLabelSx}>
        {label}
      </FormLabel>
      <Autocomplete
        freeSolo
        fullWidth
        disableClearable={false}
        options={options}
        value={value}
        inputValue={value}
        onChange={(_event, newValue) => onChange(newValue ?? '')}
        onInputChange={(_event, newInputValue, reason) => {
          if (reason === 'input' || reason === 'clear') {
            onChange(newInputValue);
          }
        }}
        disabled={disabled}
        renderInput={(params) => (
          <TextField
            id={params.id}
            disabled={params.disabled}
            fullWidth={params.fullWidth}
            size={params.size}
            placeholder={CATEGORY_PLACEHOLDERS[flowType]}
            error={error}
            slotProps={{
              inputLabel: params.slotProps.inputLabel,
              input: params.slotProps.input,
              htmlInput: {
                ...params.slotProps.htmlInput,
                id: inputId,
                maxLength: 120,
              },
            }}
            sx={
              {
                '& .MuiOutlinedInput-root': formInputSx,
              } as SxProps<Theme>
            }
          />
        )}
        slotProps={{
          popper: {
            placement: 'bottom-start',
            modifiers: [{ name: 'flip', enabled: false }],
          },
          paper: {
            sx: {
              borderRadius: '10px',
              mt: 0.5,
              border: '1px solid #E2E8F0',
              boxShadow: '0 10px 30px -10px rgba(15, 23, 42, 0.12)',
            },
          },
        }}
      />
      {helperText ? (
        <FormHelperText sx={{ ...formHelperSx, whiteSpace: 'normal' }}>{helperText}</FormHelperText>
      ) : null}
    </FormControl>
  );
}
