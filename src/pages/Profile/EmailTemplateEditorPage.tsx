import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { FormTextField } from '@components/forms/fields';
import { formLabelSx } from '@components/forms/fields/formFieldStyles';
import { EmailTemplateVariablePicker } from '@components/profile/EmailTemplateVariablePicker';
import { EmailTemplateVibeDialog } from '@components/profile/EmailTemplateVibeDialog';
import { EmailTemplateService } from '@services/EmailTemplateService';
import type { EmailTemplateSuggestionMode, EmailTemplateTone } from '@app-types/request';
import type { EmailTemplateResponse, EmailTemplateVariableOption } from '@app-types/response';
import {
  appendVariableToken,
  formatVariableToken,
  removeLastVariableToken,
} from '@utils/emailTemplateVariables';
import { resolveSuggestionMode } from '@utils/emailTemplateSuggestionMode';
import { formatDateTime, getErrorMessage } from '@utils/index';
import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

interface TemplateFormState {
  nome: string;
  assunto: string;
  corpo: string;
}

const emptyForm: TemplateFormState = { nome: '', assunto: '', corpo: '' };
const LIST_PATH = '/perfil/templates-email';

type EditorMode = 'create' | 'edit' | 'view';

function resolveMode(pathname: string, id?: string): EditorMode {
  if (pathname.endsWith('/novo')) return 'create';
  if (pathname.endsWith('/editar')) return 'edit';
  if (id) return 'view';
  return 'create';
}

function modeTitle(mode: EditorMode, templateName?: string): string {
  if (mode === 'create') return 'Novo template';
  if (mode === 'edit') return 'Editar template';
  return templateName ?? 'Template';
}

function modeSubtitle(mode: EditorMode): string {
  if (mode === 'create') return 'Crie um modelo reutilizável com variáveis dinâmicas';
  if (mode === 'edit') return 'Altere o conteúdo e salve quando terminar';
  return 'Visualização do template — use Editar para modificar';
}

export function EmailTemplateEditorPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const mode = resolveMode(location.pathname, id);
  const readOnly = mode === 'view';
  const templateId = id ? Number(id) : null;

  const [template, setTemplate] = useState<EmailTemplateResponse | null>(null);
  const [variables, setVariables] = useState<EmailTemplateVariableOption[]>([]);
  const [form, setForm] = useState<TemplateFormState>(emptyForm);
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(mode !== 'create');
  const [saving, setSaving] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [vibeOpen, setVibeOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const vars = await EmailTemplateService.getVariables();
      setVariables(vars);

      if (mode !== 'create' && templateId) {
        const data = await EmailTemplateService.getById(templateId);
        setTemplate(data);
        setForm({
          nome: data.nome,
          assunto: data.assunto,
          corpo: data.corpo,
        });
        setSelectedKeys(new Set(data.variaveis));
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [mode, templateId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const goBack = () => navigate(LIST_PATH);

  const toggleVariable = (key: string) => {
    const wasSelected = selectedKeys.has(key);

    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (wasSelected) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });

    setForm((prev) => ({
      ...prev,
      corpo: wasSelected
        ? removeLastVariableToken(prev.corpo, key)
        : appendVariableToken(prev.corpo, key),
    }));
  };

  const selectAllVariables = () => {
    setSelectedKeys(new Set(variables.map((v) => v.key)));
  };

  const clearAllVariables = () => {
    setSelectedKeys(new Set());
  };

  const handleVibeConfirm = async (tone: EmailTemplateTone) => {
    setAiLoading(true);
    setAiError(null);
    try {
      const selectedVariables = variables.filter((v) => selectedKeys.has(v.key));
      const suggestionMode: EmailTemplateSuggestionMode = resolveSuggestionMode(
        form.assunto,
        form.corpo,
      );

      const payload =
        suggestionMode === 'improve'
          ? {
              mode: suggestionMode,
              tone,
              variables: selectedVariables,
              assuntoDraft: form.assunto,
              corpoDraft: form.corpo,
            }
          : {
              mode: suggestionMode,
              tone,
              variables: selectedVariables,
            };

      const result = await EmailTemplateService.suggest(payload);
      setForm((prev) => ({
        ...prev,
        assunto: result.assunto,
        corpo: result.corpo,
      }));
      setSelectedKeys(new Set(result.variaveis));
      setVibeOpen(false);
    } catch (err) {
      setAiError(getErrorMessage(err));
    } finally {
      setAiLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      if (mode === 'edit' && templateId) {
        await EmailTemplateService.update(templateId, form);
      } else {
        await EmailTemplateService.create(form);
      }
      navigate(LIST_PATH);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!templateId) return;
    setSaving(true);
    try {
      await EmailTemplateService.delete(templateId);
      navigate(LIST_PATH);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
      setDeleteOpen(false);
    }
  };

  const canSave =
    !readOnly && form.nome.trim() !== '' && form.assunto.trim() !== '' && form.corpo.trim() !== '';

  if (loading) {
    return (
      <Stack spacing={2}>
        <Skeleton variant="rounded" height={48} />
        <Skeleton variant="rounded" height={480} />
      </Stack>
    );
  }

  if (mode !== 'create' && !template && !error) {
    return (
      <Box>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 3 }}>
          <IconButton aria-label="Voltar" onClick={goBack} size="small">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h2">Template não encontrado</Typography>
        </Stack>
        <Button variant="outlined" onClick={goBack}>
          Voltar para a lista
        </Button>
      </Box>
    );
  }

  return (
    <>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          alignItems: { xs: 'stretch', sm: 'flex-start' },
          justifyContent: 'space-between',
          mb: 3,
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start', minWidth: 0 }}>
          <IconButton
            aria-label="Voltar para templates"
            onClick={goBack}
            size="small"
            sx={{ mt: 0.5, flexShrink: 0 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h2" color="text.primary" noWrap>
              {modeTitle(mode, template?.nome)}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {modeSubtitle(mode)}
            </Typography>
          </Box>
        </Stack>

        {readOnly && templateId && (
          <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => navigate(`${LIST_PATH}/${templateId}/editar`)}
            >
              Editar
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => setDeleteOpen(true)}
            >
              Excluir
            </Button>
          </Stack>
        )}
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
        {readOnly && (
          <Grid
            size={{ xs: 12, lg: 4 }}
            sx={{
              position: { lg: 'sticky' },
              top: { lg: 16 },
              alignSelf: 'flex-start',
            }}
          >
            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
              <Stack spacing={2.5}>
                <Box>
                  <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>
                    Variáveis utilizadas
                  </Typography>
                  {template && template.variaveis.length > 0 ? (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1 }}>
                      {template.variaveis.map((key) => (
                        <Chip
                          key={key}
                          label={formatVariableToken(key)}
                          size="small"
                          sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}
                        />
                      ))}
                    </Box>
                  ) : (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      Nenhuma variável dinâmica.
                    </Typography>
                  )}
                </Box>
                {template && (
                  <>
                    <Box>
                      <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>
                        Criado em
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 0.5 }}>
                        {formatDateTime(template.createdAt)}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>
                        Atualizado em
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 0.5 }}>
                        {formatDateTime(template.updatedAt)}
                      </Typography>
                    </Box>
                  </>
                )}
              </Stack>
            </Paper>
          </Grid>
        )}

        <Grid size={{ xs: 12, lg: readOnly ? 8 : 12 }}>
          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
            <Grid container spacing={2.5}>
              <Grid size={12}>
                <FormTextField
                  label="Nome"
                  name="nome"
                  value={form.nome}
                  onChange={(e) => setForm((prev) => ({ ...prev, nome: e.target.value }))}
                  readOnly={readOnly || aiLoading}
                />
              </Grid>
              <Grid size={12}>
                <FormTextField
                  label="Assunto"
                  name="assunto"
                  value={form.assunto}
                  onChange={(e) => setForm((prev) => ({ ...prev, assunto: e.target.value }))}
                  readOnly={readOnly || aiLoading}
                />
              </Grid>

              {!readOnly && (
                <Grid size={12}>
                  {aiError && (
                    <Alert severity="error" sx={{ mb: 2 }} onClose={() => setAiError(null)}>
                      {aiError}
                    </Alert>
                  )}
                  <EmailTemplateVariablePicker
                    variables={variables}
                    selectedKeys={selectedKeys}
                    onToggleVariable={toggleVariable}
                    onSelectAll={selectAllVariables}
                    onClearAll={clearAllVariables}
                  />
                </Grid>
              )}

              <Grid size={12}>
                {!readOnly && (
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}
                  >
                    <Typography component="span" sx={formLabelSx}>
                      Corpo
                    </Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<AutoAwesomeIcon />}
                      onClick={() => setVibeOpen(true)}
                      disabled={aiLoading || selectedKeys.size === 0}
                    >
                      {aiLoading ? 'Gerando...' : 'Surpreenda-me'}
                    </Button>
                  </Stack>
                )}
                <FormTextField
                  label={readOnly ? 'Corpo' : '\u00A0'}
                  name="corpo"
                  value={form.corpo}
                  onChange={(e) => setForm((prev) => ({ ...prev, corpo: e.target.value }))}
                  multiline
                  minRows={readOnly ? 12 : 14}
                  placeholder={
                    readOnly
                      ? undefined
                      : 'Escreva o corpo do template ou use o Copiloto IA acima.'
                  }
                  readOnly={readOnly || aiLoading}
                  sx={
                    readOnly
                      ? undefined
                      : {
                          '& .MuiFormLabel-root': {
                            clip: 'rect(0 0 0 0)',
                            clipPath: 'inset(50%)',
                            height: 1,
                            overflow: 'hidden',
                            position: 'absolute',
                            whiteSpace: 'nowrap',
                            width: 1,
                          },
                        }
                  }
                />
              </Grid>
            </Grid>
          </Paper>

          {!readOnly && (
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ mt: 2.5, pt: 1, justifyContent: 'flex-end' }}
            >
              <Button onClick={goBack} disabled={saving || aiLoading}>
                Cancelar
              </Button>
              <Button
                variant="contained"
                onClick={() => void handleSave()}
                disabled={saving || aiLoading || !canSave}
              >
                {saving ? 'Salvando...' : 'Salvar'}
              </Button>
            </Stack>
          )}
        </Grid>
      </Grid>

      <EmailTemplateVibeDialog
        open={vibeOpen}
        loading={aiLoading}
        onClose={() => !aiLoading && setVibeOpen(false)}
        onConfirm={(tone) => void handleVibeConfirm(tone)}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir template"
        message={`Deseja excluir o template "${template?.nome}"?`}
        loading={saving}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
