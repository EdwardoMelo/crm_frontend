import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { useState } from 'react';

interface CopyableFieldProps {
  label: string;
  value: string | null | undefined;
}

export function CopyableField({ label, value }: CopyableFieldProps) {
  const [copied, setCopied] = useState(false);
  const display = value?.trim() || '—';

  const handleCopy = async () => {
    if (!value?.trim()) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Box sx={{ mb: 1.5 }}>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.25 }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.5 }}>
        <Typography variant="body2" sx={{ flex: 1, wordBreak: 'break-word' }}>
          {display}
        </Typography>
        {value?.trim() && (
          <Tooltip title={copied ? 'Copiado!' : 'Copiar'}>
            <IconButton size="small" onClick={() => void handleCopy()} aria-label={`Copiar ${label}`}>
              <ContentCopyIcon fontSize="inherit" />
            </IconButton>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}
