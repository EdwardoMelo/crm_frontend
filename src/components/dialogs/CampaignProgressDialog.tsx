import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import { CampaignService } from '@services/CampaignService';
import type {
  EmailCampaignDetailResponse,
  EmailCampaignStatus,
  QueuedEmailStatus,
} from '@app-types/response';
import { getErrorMessage } from '@utils/index';
import { useEffect, useRef, useState } from 'react';

interface CampaignProgressDialogProps {
  open: boolean;
  campaignId: number | null;
  onClose: () => void;
}

const POLL_INTERVAL_MS = 2500;

const CAMPAIGN_STATUS_LABEL: Record<EmailCampaignStatus, string> = {
  PROCESSANDO: 'Processando',
  CONCLUIDA: 'Concluída',
  CONCLUIDA_COM_FALHAS: 'Concluída com falhas',
  FALHA: 'Falha',
};

const QUEUED_STATUS_COLOR: Record<
  QueuedEmailStatus,
  'default' | 'info' | 'success' | 'error' | 'warning'
> = {
  PENDENTE: 'default',
  PROCESSANDO: 'info',
  ENVIADO: 'success',
  FALHA: 'error',
};

const QUEUED_STATUS_LABEL: Record<QueuedEmailStatus, string> = {
  PENDENTE: 'Pendente',
  PROCESSANDO: 'Enviando',
  ENVIADO: 'Enviado',
  FALHA: 'Falha',
};

function isTerminal(status: EmailCampaignStatus): boolean {
  return status !== 'PROCESSANDO';
}

export function CampaignProgressDialog({ open, campaignId, onClose }: CampaignProgressDialogProps) {
  const [campaign, setCampaign] = useState<EmailCampaignDetailResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!open || campaignId === null) {
      return;
    }

    let active = true;

    const stopPolling = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    const poll = async () => {
      try {
        const data = await CampaignService.getById(campaignId);
        if (!active) return;
        setCampaign(data);
        if (isTerminal(data.status)) {
          stopPolling();
        }
      } catch (err) {
        if (!active) return;
        setError(getErrorMessage(err));
        stopPolling();
      }
    };

    setCampaign(null);
    setError(null);
    void poll();
    timerRef.current = setInterval(() => void poll(), POLL_INTERVAL_MS);

    return () => {
      active = false;
      stopPolling();
    };
  }, [open, campaignId]);

  const total = campaign?.totalDestinatarios ?? 0;
  const processados = (campaign?.totalEnviados ?? 0) + (campaign?.totalFalhados ?? 0);
  const progresso = total > 0 ? Math.round((processados / total) * 100) : 0;
  const finalizado = campaign ? isTerminal(campaign.status) : false;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Envio da campanha</DialogTitle>
      <DialogContent dividers>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {campaign && (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Typography variant="subtitle2">Status:</Typography>
              <Chip
                size="small"
                label={CAMPAIGN_STATUS_LABEL[campaign.status]}
                color={
                  campaign.status === 'CONCLUIDA'
                    ? 'success'
                    : campaign.status === 'FALHA'
                      ? 'error'
                      : campaign.status === 'CONCLUIDA_COM_FALHAS'
                        ? 'warning'
                        : 'info'
                }
              />
            </Box>

            <LinearProgress
              variant="determinate"
              value={progresso}
              sx={{ height: 8, borderRadius: 1, mb: 2 }}
            />

            <Grid container spacing={1} sx={{ mb: 1 }}>
              <Grid size={3}>
                <Typography variant="caption" color="text.secondary">
                  Total
                </Typography>
                <Typography variant="h6">{campaign.totalDestinatarios}</Typography>
              </Grid>
              <Grid size={3}>
                <Typography variant="caption" color="text.secondary">
                  Enviados
                </Typography>
                <Typography variant="h6" color="success.main">
                  {campaign.totalEnviados}
                </Typography>
              </Grid>
              <Grid size={3}>
                <Typography variant="caption" color="text.secondary">
                  Falhas
                </Typography>
                <Typography variant="h6" color="error.main">
                  {campaign.totalFalhados}
                </Typography>
              </Grid>
              <Grid size={3}>
                <Typography variant="caption" color="text.secondary">
                  Pendentes
                </Typography>
                <Typography variant="h6">{campaign.totalPendentes}</Typography>
              </Grid>
            </Grid>

            {campaign.totalIgnorados > 0 && (
              <Alert severity="warning" sx={{ mb: 2 }}>
                {campaign.totalIgnorados} destinatário(s) foram ignorados por não terem e-mail
                válido.
              </Alert>
            )}

            <Divider sx={{ my: 1 }} />

            <List dense sx={{ maxHeight: 280, overflow: 'auto' }}>
              {campaign.destinatarios.map((item) => (
                <ListItem
                  key={item.id}
                  secondaryAction={
                    <Chip
                      size="small"
                      label={QUEUED_STATUS_LABEL[item.status]}
                      color={QUEUED_STATUS_COLOR[item.status]}
                    />
                  }
                >
                  <ListItemText
                    primary={item.destinatario}
                    secondary={item.status === 'FALHA' && item.erro ? item.erro : undefined}
                    slotProps={{ secondary: { color: 'error.main' } }}
                  />
                </ListItem>
              ))}
            </List>
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button variant="contained" onClick={onClose}>
          {finalizado ? 'Fechar' : 'Fechar (continua em segundo plano)'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
