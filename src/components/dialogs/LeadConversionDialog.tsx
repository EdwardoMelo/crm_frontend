import { Box, Dialog, DialogTitle, Typography } from '@mui/material';
import { ClientForm } from '@components/forms/ClientForm';
import type { ClientFormData } from '@components/forms/schemas';
import type { ClientResponse } from '@app-types/response';

export interface LeadConversionSource {
  nome: string;
  email: string | null;
  telefone: string | null;
  empresa: string | null;
  observacoes?: string | null;
}

interface LeadConversionDialogProps {
  open: boolean;
  lead: LeadConversionSource | null;
  saving?: boolean;
  onSubmit: (data: ClientFormData) => void;
  onClose: () => void;
}

export function LeadConversionDialog({
  open,
  lead,
  saving,
  onSubmit,
  onClose,
}: LeadConversionDialogProps) {
  if (!lead) return null;

  const defaults: Partial<ClientResponse> = {
    nome: lead.nome,
    email: lead.email ?? '',
    telefone: lead.telefone,
    empresa: lead.empresa,
    observacoes: lead.observacoes ?? '',
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Converter lead em cliente</DialogTitle>
      <Box sx={{ px: 3, pb: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Complete as informações do cliente. Campos como e-mail e documento ajudam a manter um
          cadastro mais completo.
        </Typography>
      </Box>
      <ClientForm
        key={lead.nome}
        defaultValues={defaults}
        loading={saving}
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </Dialog>
  );
}
