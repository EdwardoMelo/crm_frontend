import AttachFileIcon from '@mui/icons-material/AttachFile';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { CopyableField } from '@components/common/CopyableField';
import { BudgetEmailTemplateService } from '@services/BudgetEmailTemplateService';
import { BudgetService } from '@services/BudgetService';
import type { BudgetResponse } from '@app-types/response';
import type {
  BudgetEmailContextResponse,
  BudgetEmailTemplatePreviewResponse,
} from '@app-types/response';
import { getErrorMessage } from '@utils/index';
import { useCallback, useEffect, useState } from 'react';

interface BudgetSendEmailDialogProps {
  open: boolean;
  budget: BudgetResponse | null;
  onClose: () => void;
  onSent: () => void;
}

export function BudgetSendEmailDialog({
  open,
  budget,
  onClose,
  onSent,
}: BudgetSendEmailDialogProps) {
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [context, setContext] = useState<BudgetEmailContextResponse | null>(null);
  const [assunto, setAssunto] = useState('');
  const [corpo, setCorpo] = useState('');
  const [templateId, setTemplateId] = useState<number | ''>('');
  const [saveAsTemplate, setSaveAsTemplate] = useState(false);
  const [templateNome, setTemplateNome] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [preview, setPreview] = useState<BudgetEmailTemplatePreviewResponse | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const loadContext = useCallback(async () => {
    if (!budget) return;
    setLoading(true);
    setError(null);
    try {
      const data = await BudgetService.getEmailContext(budget.id);
      setContext(data);
      setAssunto(data.assuntoSugerido);
      setCorpo('');
      setTemplateId('');
      setSaveAsTemplate(false);
      setTemplateNome('');
      setFile(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [budget]);

  useEffect(() => {
    if (open && budget) {
      void loadContext();
    }
  }, [open, budget, loadContext]);

  const handleTemplateChange = (id: number | '') => {
    setTemplateId(id);
    if (!id || !context) return;
    const template = context.templates.find((t) => t.id === id);
    if (template) {
      setAssunto(template.assunto);
      setCorpo(template.corpo);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    setFile(selected);
  };

  const handlePreviewTemplate = async () => {
    if (!budget) return;
    setPreviewLoading(true);
    setError(null);
    try {
      const result = await BudgetEmailTemplateService.preview({
        budgetId: budget.id,
        assunto,
        corpo,
      });
      setPreview(result);
      setPreviewOpen(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleSend = async () => {
    if (!budget) return;
    setSending(true);
    setError(null);
    try {
      await BudgetService.sendEmail(
        budget.id,
        {
          assunto,
          corpo,
          templateId: templateId === '' ? undefined : templateId,
          saveAsTemplate,
          templateNome: saveAsTemplate ? templateNome : undefined,
        },
        file ?? undefined,
      );
      onSent();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  const canSend = Boolean(assunto.trim() && corpo.trim() && (file || context?.arquivo));

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
        <DialogTitle>Enviar orçamento por e-mail</DialogTitle>
        <DialogContent dividers>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
              <CircularProgress />
            </Box>
          ) : context ? (
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Sua empresa
                </Typography>
                <CopyableField label="Nome" value={context.empresa.nome} />
                <CopyableField label="Razão social" value={context.empresa.razaoSocial} />
                <CopyableField label="Nome fantasia" value={context.empresa.nomeFantasia} />
                <CopyableField label="CNPJ" value={context.empresa.cnpj} />
                <CopyableField label="E-mail" value={context.empresa.email} />
                <CopyableField label="Telefone" value={context.empresa.telefone} />
                <CopyableField label="Endereço" value={context.empresa.endereco} />
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Cliente
                </Typography>
                <CopyableField label="Nome" value={context.cliente.nome} />
                <CopyableField label="E-mail" value={context.cliente.email} />
                <CopyableField label="Telefone" value={context.cliente.telefone} />
                <CopyableField label="Empresa" value={context.cliente.empresa} />
                <CopyableField label="Documento" value={context.cliente.documento} />
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Orçamento
                </Typography>
                <CopyableField label="Título" value={context.orcamento.titulo} />
                <CopyableField label="Valor" value={context.orcamento.valorFormatado} />
                <CopyableField label="Validade" value={context.orcamento.validadeFormatada} />
                <CopyableField label="Descrição" value={context.orcamento.descricao} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel id="template-select-label">Template (opcional)</InputLabel>
                  <Select
                    labelId="template-select-label"
                    label="Template (opcional)"
                    value={templateId}
                    onChange={(e) => handleTemplateChange(e.target.value as number | '')}
                  >
                    <MenuItem value="">Nenhum</MenuItem>
                    {context.templates.map((template) => (
                      <MenuItem key={template.id} value={template.id}>
                        {template.nome}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  label="Destinatário"
                  value={context.destinatario}
                  disabled
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Assunto"
                  value={assunto}
                  onChange={(e) => setAssunto(e.target.value)}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Corpo do e-mail"
                  value={corpo}
                  onChange={(e) => setCorpo(e.target.value)}
                  multiline
                  minRows={8}
                  placeholder="Escreva o corpo do e-mail. Use os dados ao lado para copiar e colar."
                  sx={{ mb: 2 }}
                />

                <Box sx={{ mb: 2 }}>
                  <Button variant="outlined" component="label" startIcon={<AttachFileIcon />}>
                    {file ? file.name : context.arquivo ? 'Substituir PDF' : 'Anexar PDF do orçamento'}
                    <input type="file" hidden accept="application/pdf" onChange={handleFileChange} />
                  </Button>
                  {context.arquivo && !file && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                      Arquivo salvo: {context.arquivo.fileName}
                    </Typography>
                  )}
                </Box>

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={saveAsTemplate}
                      onChange={(e) => setSaveAsTemplate(e.target.checked)}
                    />
                  }
                  label="Salvar como template após enviar"
                />

                {saveAsTemplate && (
                  <TextField
                    fullWidth
                    label="Nome do template"
                    value={templateNome}
                    onChange={(e) => setTemplateNome(e.target.value)}
                    sx={{ mt: 1 }}
                  />
                )}
              </Grid>
            </Grid>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={sending}>
            Cancelar
          </Button>
          <Button
            onClick={() => void handlePreviewTemplate()}
            disabled={!assunto.trim() || !corpo.trim() || previewLoading || sending}
          >
            {previewLoading ? 'Gerando...' : 'Gerar template'}
          </Button>
          <Button
            variant="contained"
            onClick={() => void handleSend()}
            disabled={!canSend || sending}
          >
            {sending ? 'Enviando...' : 'Enviar e-mail'}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Preview do template</DialogTitle>
        <DialogContent dividers>
          {preview && (
            <>
              <Typography variant="subtitle2" gutterBottom>
                Variáveis detectadas
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {preview.variaveis.length > 0 ? preview.variaveis.join(', ') : 'Nenhuma variável detectada'}
              </Typography>
              <Typography variant="subtitle2" gutterBottom>
                Assunto
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, whiteSpace: 'pre-wrap' }}>
                {preview.assunto}
              </Typography>
              <Typography variant="subtitle2" gutterBottom>
                Corpo
              </Typography>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {preview.corpo}
              </Typography>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewOpen(false)}>Fechar</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
