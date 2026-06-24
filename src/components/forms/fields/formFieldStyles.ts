import type { SxProps, Theme } from '@mui/material/styles';

export const formLabelSx: SxProps<Theme> = {
  position: 'relative',
  transform: 'none',
  fontSize: '0.8125rem',
  fontWeight: 500,
  color: '#64748B',
  mb: 0.75,
  '&.Mui-focused': { color: '#64748B' },
  '&.Mui-error': { color: '#EF4444' },
  '&.Mui-disabled': { color: '#94A3B8' },
};

export const formSelectMenuProps = {
  slotProps: {
    paper: {
      sx: {
        borderRadius: '10px',
        mt: 0.5,
        border: '1px solid #E2E8F0',
        boxShadow: '0 10px 30px -10px rgba(15, 23, 42, 0.12)',
        '& .MuiMenuItem-root': {
          fontSize: '0.9375rem',
          borderRadius: '6px',
          mx: 0.5,
          my: 0.25,
        },
      },
    },
  },
};

export const formInputSx: SxProps<Theme> = {
  borderRadius: '10px',
  bgcolor: '#F8FAFC',
  fontSize: '0.9375rem',
  transition: 'border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#E2E8F0',
    borderWidth: '1px',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: '#CBD5E1',
  },
  '&.Mui-focused': {
    bgcolor: '#FFFFFF',
    boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.12)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#2563EB',
    borderWidth: '1px',
  },
  '&.Mui-error .MuiOutlinedInput-notchedOutline': {
    borderColor: '#EF4444',
  },
  '&.Mui-error.Mui-focused': {
    boxShadow: '0 0 0 3px rgba(239, 68, 68, 0.12)',
  },
  '&.Mui-disabled': {
    bgcolor: '#F1F5F9',
    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#E2E8F0' },
  },
  '& .MuiOutlinedInput-input': {
    py: 1.25,
    px: 1.5,
    '&::placeholder': {
      color: '#94A3B8',
      opacity: 1,
    },
  },
  '&.MuiInputBase-multiline': {
    py: 0,
    alignItems: 'flex-start',
    '& .MuiOutlinedInput-input': {
      py: 1.25,
    },
  },
};

export const formSelectSx: SxProps<Theme> = {
  ...formInputSx,
  '& .MuiSelect-select': {
    py: 1.25,
    px: 1.5,
    display: 'flex',
    alignItems: 'center',
  },
  '& .MuiSelect-icon': {
    color: '#64748B',
    right: 12,
  },
};

export const formSegmentedContainerSx: SxProps<Theme> = {
  display: 'flex',
  p: '3px',
  gap: '3px',
  bgcolor: '#F1F5F9',
  borderRadius: '10px',
  border: '1px solid #E2E8F0',
};

export const formSegmentedOptionSx = (selected: boolean): SxProps<Theme> => ({
  flex: 1,
  py: 1.1,
  px: 1.25,
  borderRadius: '8px',
  border: 'none',
  bgcolor: selected ? '#FFFFFF' : 'transparent',
  boxShadow: selected ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none',
  fontWeight: selected ? 600 : 500,
  fontSize: '0.8125rem',
  lineHeight: 1.4,
  color: selected ? '#0F172A' : '#64748B',
  cursor: 'pointer',
  fontFamily: 'inherit',
  transition: 'all 150ms ease',
  whiteSpace: 'nowrap',
  '&:hover': {
    color: '#0F172A',
  },
  '&:disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

export const formSwitchRowSx: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 2,
  px: 1.5,
  py: 1.25,
  bgcolor: '#F8FAFC',
  borderRadius: '10px',
  border: '1px solid #E2E8F0',
};

export const formHelperSx: SxProps<Theme> = {
  mx: 0,
  mt: 0.75,
  fontSize: '0.75rem',
  lineHeight: 1.5,
  color: '#94A3B8',
  '&.Mui-error': { color: '#EF4444' },
};
