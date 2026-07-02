import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Alert, Button, IconButton, Stack } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { PageHeader } from '@components/common/PageHeader';
import { EmailTemplatesGuide } from '@components/profile/EmailTemplatesGuide';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { EmailTemplateService } from '@services/EmailTemplateService';
import type { EmailTemplateResponse } from '@app-types/response';
import { getErrorMessage } from '@utils/index';
import { formatDateTime } from '@utils/index';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LIST_PATH = '/perfil/templates-email';

export function EmailTemplatesPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<EmailTemplateResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<EmailTemplateResponse | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const templates = await EmailTemplateService.getAll();
      setItems(templates);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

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
    {
      field: 'nome',
      headerName: 'Nome',
      flex: 1,
      minWidth: 160,
      renderCell: ({ row }) => (
        <Button
          variant="text"
          size="small"
          onClick={() => navigate(`${LIST_PATH}/${row.id}`)}
          sx={{ textTransform: 'none', justifyContent: 'flex-start', px: 0, minWidth: 0 }}
        >
          {row.nome}
        </Button>
      ),
    },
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
      width: 130,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton
            size="small"
            aria-label="Visualizar template"
            onClick={() => navigate(`${LIST_PATH}/${row.id}`)}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Editar template"
            onClick={() => navigate(`${LIST_PATH}/${row.id}/editar`)}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            aria-label="Excluir template"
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
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate(`${LIST_PATH}/novo`)}
          >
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
        emptyDescription="Crie um template para reutilizar em envios de orçamento por e-mail."
      />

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
