import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Typography,
  alpha,
} from '@mui/material';
import type { EmailTemplateTone } from '@app-types/request';
import { useState } from 'react';

const TONE_OPTIONS: {
  value: EmailTemplateTone;
  title: string;
  subtitle: string;
}[] = [
  {
    value: 'formal',
    title: 'Modo cartório',
    subtitle: 'Respeitoso e impecável. Ninguém vai processar.',
  },
  {
    value: 'descontraido',
    title: 'Café com o cliente',
    subtitle: 'Simpático, mas ainda fecha negócio.',
  },
  {
    value: 'minimalista',
    title: 'TL;DR',
    subtitle: 'Valor, PDF, tchau. Três linhas e pronto.',
  },
];

export interface EmailTemplateVibeDialogProps {
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  onConfirm: (tone: EmailTemplateTone) => void;
}

export function EmailTemplateVibeDialog({
  open,
  loading = false,
  onClose,
  onConfirm,
}: EmailTemplateVibeDialogProps) {
  const [tone, setTone] = useState<EmailTemplateTone>('formal');

  const handleConfirm = () => {
    onConfirm(tone);
  };

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 600, pb: 1 }}>Escolha a vibe</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={1}>
          {TONE_OPTIONS.map((option) => {
            const selected = tone === option.value;
            return (
              <Paper
                key={option.value}
                variant="outlined"
                onClick={() => !loading && setTone(option.value)}
                sx={{
                  p: 1.25,
                  cursor: loading ? 'default' : 'pointer',
                  borderRadius: 1.5,
                  borderColor: selected ? 'primary.main' : 'divider',
                  bgcolor: selected ? alpha('#2563EB', 0.08) : 'background.paper',
                  transition: 'border-color 0.15s, background-color 0.15s',
                  opacity: loading ? 0.7 : 1,
                  '&:hover': {
                    borderColor: loading ? undefined : selected ? 'primary.main' : 'grey.400',
                  },
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {option.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {option.subtitle}
                </Typography>
              </Paper>
            );
          })}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={handleConfirm} disabled={loading}>
          {loading ? 'Gerando...' : 'Gerar sugestão'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
