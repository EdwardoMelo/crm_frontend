import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { Box, Button, Chip, Stack, Typography, alpha } from '@mui/material';
import type { EmailTemplateVariableOption } from '@app-types/response';
import { formatVariableToken, groupVariablesByDomain } from '@utils/emailTemplateVariables';
import { useMemo } from 'react';

export interface EmailTemplateVariablePickerProps {
  variables: EmailTemplateVariableOption[];
  selectedKeys: Set<string>;
  onToggleVariable: (key: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}

export function EmailTemplateVariablePicker({
  variables,
  selectedKeys,
  onToggleVariable,
  onSelectAll,
  onClearAll,
}: EmailTemplateVariablePickerProps) {
  const variableGroups = useMemo(() => groupVariablesByDomain(variables), [variables]);

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: alpha('#2563EB', 0.25),
        bgcolor: alpha('#2563EB', 0.04),
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.5 }}>
        <AutoAwesomeIcon fontSize="small" color="primary" />
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
          Variáveis
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, fontStyle: 'italic' }}>
        Marque as variáveis, escolha a vibe — eu rascunho, você edita.
      </Typography>

      <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
        <Button size="small" onClick={onSelectAll} sx={{ textTransform: 'none', minWidth: 0, px: 1 }}>
          Todas
        </Button>
        <Button size="small" onClick={onClearAll} sx={{ textTransform: 'none', minWidth: 0, px: 1 }}>
          Limpar
        </Button>
      </Stack>

      {variableGroups.map((group) => (
        <Box key={group.domain} sx={{ mb: 1.5 }}>
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{ display: 'block', mb: 0.75, letterSpacing: 1 }}
          >
            {group.label}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {group.variables.map((variable) => {
              const selected = selectedKeys.has(variable.key);
              return (
                <Chip
                  key={variable.key}
                  label={formatVariableToken(variable.key)}
                  size="small"
                  clickable
                  color={selected ? 'primary' : 'default'}
                  variant={selected ? 'filled' : 'outlined'}
                  onClick={() => onToggleVariable(variable.key)}
                  sx={{ fontFamily: 'monospace', fontSize: '0.7rem' }}
                />
              );
            })}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
