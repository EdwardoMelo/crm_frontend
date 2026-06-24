import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { PageHeader } from '@components/common/PageHeader';
import { EmailTemplatesGuide } from '@components/profile/EmailTemplatesGuide';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { FormTextField } from '@components/forms/fields';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { EmailTemplateService } from '@services/EmailTemplateService';
import type {
  EmailTemplateResponse,
  EmailTemplateVariableOption,
} from '@app-types/response';
import { getErrorMessage } from '@utils/index';
import { formatDateTime } from '@utils/index';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface TemplateFormState {
  nome: string;
  assunto: string;
  corpo: string;
}

const emptyForm: TemplateFormState = { nome: '', assunto: '', corpo: '' };

const VARIABLE_DOMAIN_ORDER = ['empresa', 'cliente', 'orcamento', 'usuario'] as const;

const VARIABLE_DOMAIN_LABELS: Record<(typeof VARIABLE_DOMAIN_ORDER)[number], string> = {
  empresa: 'Empresa',
  cliente: 'Cliente',
  orcamento: 'Orçamento',
  usuario: 'Usuário',
};

function formatVariableToken(key: string): string {
  return `{{${key}}}`;
}

function groupVariablesByDomain(variables: EmailTemplateVariableOption[]) {
  const groups = new Map<string, EmailTemplateVariableOption[]>();

  for (const variable of variables) {
    const domain = variable.key.split('.')[0] ?? 'outros';
    const list = groups.get(domain) ?? [];
    list.push(variable);
    groups.set(domain, list);
  }

  return VARIABLE_DOMAIN_ORDER.filter((domain) => groups.has(domain)).map((domain) => ({
    domain,
    label: VARIABLE_DOMAIN_LABELS[domain],
    variables: groups.get(domain) ?? [],
  }));
}

export function EmailTemplatesPage() {
  const [items, setItems] = useState<EmailTemplateResponse[]>([]);
  const [variables, setVariables] = useState<EmailTemplateVariableOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<EmailTemplateResponse | null>(null);
  const [form, setForm] = useState<TemplateFormState>(emptyForm);

  const variableGroups = useMemo(() => groupVariablesByDomain(variables), [variables]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [templates, vars] = await Promise.all([
        EmailTemplateService.getAll(),
        EmailTemplateService.getVariables(),
      ]);
      setItems(templates);
      setVariables(vars);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const openCreate = () => {
    setSelected(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEdit = (template: EmailTemplateResponse) => {
    setSelected(template);
    setForm({
      nome: template.nome,
      assunto: template.assunto,
      corpo: template.corpo,
    });
    setFormOpen(true);
  };

  const insertVariable = (key: string) => {
    setForm((prev) => ({ ...prev, corpo: `${prev.corpo}{{${key}}}` }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      if (selected) {
        await EmailTemplateService.update(selected.id, form);
      } else {
        await EmailTemplateService.create(form);
      }
      setFormOpen(false);
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await EmailTemplateService.delete(selected.id);
      setDeleteOpen(false);
      setSelected(null);
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const columns: GridColDef<EmailTemplateResponse>[] = [
    { field: 'nome', headerName: 'Nome', flex: 1, minWidth: 160 },
    { field: 'assunto', headerName: 'Assunto', flex: 1, minWidth: 200 },
    {
      field: 'variaveis',
      headerName: 'Variáveis',
      flex: 1,
      minWidth: 180,
      valueGetter: (_, row) => row.variaveis.join(', '),
    },
    {
      field: 'updatedAt',
      headerName: 'Atualizado',
      width: 160,
      valueFormatter: (value) => formatDateTime(value as string),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 100,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" onClick={() => openEdit(row)}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => {
              setSelected(row);
              setDeleteOpen(true);
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Templates de e-mail"
        subtitle="Gerencie modelos reutilizáveis com variáveis dinâmicas"
        actionButton={
          <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
            Novo template
          </Button>
        }
      />

      <EmailTemplatesGuide />

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <VirtualizedTable
        rows={items}
        columns={columns}
        loading={loading}
        emptyTitle="Nenhum template"
        emptyDescription="Crie um template manualmente ou gere um ao enviar um orçamento por e-mail."
      />

      <Dialog
        fullScreen
        open={formOpen}
        onClose={() => setFormOpen(false)}
        sx={{ '& .MuiDialog-paper': { display: 'flex', flexDirection: 'column' } }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            py: 1,
            px: 2,
            minHeight: 48,
            typography: 'subtitle1',
            fontWeight: 600,
          }}
        >
          {selected ? 'Editar template' : 'Novo template'}
          <IconButton
            aria-label="Fechar"
            onClick={() => setFormOpen(false)}
            edge="end"
            size="small"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 0, flex: 1, overflow: 'hidden' }}>
          <Grid container sx={{ height: '100%' }}>
            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{
                borderRight: { md: '1px solid' },
                borderColor: { md: 'divider' },
                bgcolor: 'grey.50',
                p: 3,
                overflowY: 'auto',
                maxHeight: { xs: '40vh', md: 'none' },
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }} gutterBottom>
                Variáveis
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Clique para inserir no corpo do e-mail.
              </Typography>

              {variableGroups.map((group) => (
                <Box key={group.domain} sx={{ mb: 3 }}>
                  <Typography
                    variant="overline"
                    color="text.secondary"
                    sx={{ display: 'block', mb: 1, letterSpacing: 1 }}
                  >
                    {group.label}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {group.variables.map((variable) => (
                      <Chip
                        key={variable.key}
                        label={formatVariableToken(variable.key)}
                        size="small"
                        onClick={() => insertVariable(variable.key)}
                        clickable
                        sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}
                      />
                    ))}
                  </Box>
                </Box>
              ))}
            </Grid>

            <Grid size={{ xs: 12, md: 8 }} sx={{ p: 3, overflowY: 'auto' }}>
              <Grid container spacing={2.5}>
                <Grid size={12}>
                  <FormTextField
                    label="Nome"
                    name="nome"
                    value={form.nome}
                    onChange={(e) => setForm((prev) => ({ ...prev, nome: e.target.value }))}
                  />
                </Grid>
                <Grid size={12}>
                  <FormTextField
                    label="Assunto"
                    name="assunto"
                    value={form.assunto}
                    onChange={(e) => setForm((prev) => ({ ...prev, assunto: e.target.value }))}
                  />
                </Grid>
                <Grid size={12}>
                  <FormTextField
                    label="Corpo"
                    name="corpo"
                    value={form.corpo}
                    onChange={(e) => setForm((prev) => ({ ...prev, corpo: e.target.value }))}
                    multiline
                    minRows={16}
                    placeholder="Escreva o corpo do template. Use as variáveis ao lado."
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 2, py: 0.75, minHeight: 44 }}>
          <Button size="small" onClick={() => setFormOpen(false)} disabled={saving}>
            Cancelar
          </Button>
          <Button
            size="small"
            variant="contained"
            onClick={() => void handleSave()}
            disabled={saving || !form.nome.trim() || !form.assunto.trim() || !form.corpo.trim()}
          >
            {saving ? 'Salvando...' : 'Salvar'}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir template"
        message={`Deseja excluir o template "${selected?.nome}"?`}
        loading={saving}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
