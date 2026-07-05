import AttachFileIcon from '@mui/icons-material/AttachFile';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { FormSelect, FormTextField } from '@components/forms/fields';
import { CampaignService } from '@services/CampaignService';
import { EmailTemplateService } from '@services/EmailTemplateService';
import type { CampaignRecipientType, EmailTemplateResponse } from '@app-types/response';
import { getErrorMessage } from '@utils/index';
import { useCallback, useEffect, useState } from 'react';

interface CampaignDialogProps {
  open: boolean;
  recipientType: CampaignRecipientType;
  recipientIds: number[];
  onClose: () => void;
  onStarted: (campaignId: number) => void;
}

const COMMON_VARIABLES = [
  '{{cliente.nome}}',
  '{{cliente.email}}',
  '{{cliente.empresa}}',
  '{{empresa.nome}}',
  '{{usuario.nome}}',
];

export function CampaignDialog({
  open,
  recipientType,
  recipientIds,
  onClose,
  onStarted,
}: CampaignDialogProps) {
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [templates, setTemplates] = useState<EmailTemplateResponse[]>([]);
  const [templateId, setTemplateId] = useState<number | ''>('');
  const [assunto, setAssunto] = useState('');
  const [corpo, setCorpo] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const loadTemplates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await EmailTemplateService.getAll();
      setTemplates(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      setTemplateId('');
      setAssunto('');
      setCorpo('');
      setFile(null);
      void loadTemplates();
    }
  }, [open, loadTemplates]);

  const handleTemplateChange = (id: number | undefined) => {
    setTemplateId(id ?? '');
    if (!id) return;
    const template = templates.find((t) => t.id === id);
    if (template) {
      setAssunto(template.assunto);
      setCorpo(template.corpo);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFile(event.target.files?.[0] ?? null);
  };

  const handleStart = async () => {
    setStarting(true);
    setError(null);
    try {
      const result = await CampaignService.create(
        {
          recipientType,
          recipientIds,
          assunto,
          corpo,
          templateId: templateId === '' ? undefined : templateId,
        },
        file ?? undefined,
      );
      onStarted(result.campaignId);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setStarting(false);
    }
  };

  const canStart = Boolean(assunto.trim() && corpo.trim() && recipientIds.length > 0);
  const recipientLabel = recipientType === 'CLIENT' ? 'clientes' : 'leads';

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Campanha de e-mails</DialogTitle>
      <DialogContent dividers>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <Alert severity="info" sx={{ mb: 2 }}>
          {recipientIds.length} {recipientLabel} selecionado(s). Destinatários sem e-mail
          cadastrado serão ignorados automaticamente.
        </Alert>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={2.5}>
            <Grid size={12}>
              <FormSelect
                label="Template (opcional)"
                value={templateId === '' ? undefined : templateId}
                onChange={handleTemplateChange}
                options={templates.map((template) => ({
                  value: template.id,
                  label: template.nome,
                }))}
                emptyOption="Nenhum"
              />
            </Grid>
            <Grid size={12}>
              <FormTextField
                label="Assunto"
                name="assunto"
                value={assunto}
                onChange={(e) => setAssunto(e.target.value)}
              />
            </Grid>
            <Grid size={12}>
              <FormTextField
                label="Corpo do e-mail"
                name="corpo"
                value={corpo}
                onChange={(e) => setCorpo(e.target.value)}
                multiline
                minRows={8}
                placeholder="Escreva o corpo do e-mail. Você pode usar variáveis como {{cliente.nome}}."
              />
            </Grid>
            <Grid size={12}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                Variáveis disponíveis (substituídas por destinatário):
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {COMMON_VARIABLES.map((variable) => (
                  <Chip
                    key={variable}
                    label={variable}
                    size="small"
                    variant="outlined"
                    onClick={() => setCorpo((prev) => `${prev}${variable}`)}
                    sx={{ fontFamily: 'monospace', fontSize: '0.7rem' }}
                  />
                ))}
              </Box>
            </Grid>
            <Grid size={12}>
              <Typography variant="subtitle2" gutterBottom>
                Anexo (opcional)
              </Typography>
              <Box sx={{ p: 1.5, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  <Button size="small" variant="outlined" component="label" startIcon={<AttachFileIcon />}>
                    {file ? 'Substituir anexo' : 'Anexar arquivo'}
                    <input type="file" hidden onChange={handleFileChange} />
                  </Button>
                  <Typography variant="body2" color="text.secondary">
                    {file ? file.name : 'Nenhum arquivo anexado (máx. 10 MB).'}
                  </Typography>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button onClick={onClose} disabled={starting}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={() => void handleStart()} disabled={!canStart || starting}>
          {starting ? 'Iniciando...' : 'Iniciar envio'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
