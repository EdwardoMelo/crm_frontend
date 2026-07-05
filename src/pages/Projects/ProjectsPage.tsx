import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Button, Dialog, DialogTitle, IconButton, Stack } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { ProjectForm } from '@components/forms/ProjectForm';
import type { ProjectFormData } from '@components/forms/schemas';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { RecordDetailDialog } from '@components/dialogs/RecordDetailDialog';
import { ProjectDetailContent } from '@components/dialogs/details/ProjectDetailContent';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { fetchClients } from '@store/slices/client/clientThunks';
import {
  createProject,
  deleteProject,
  fetchProjects,
  updateProject,
} from '@store/slices/project/projectThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { ProjectResponse } from '@app-types/response';
import { openRowDetail, stopRowClick } from '@utils/dataGrid';
import { projectStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate } from '@utils/index';
import { projectServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function ProjectsPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.project);
  const { items: clients } = useAppSelector((state) => state.client);
  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<ProjectResponse | null>(null);
  const [detailItem, setDetailItem] = useState<ProjectResponse | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(projectServerSort);

  useEffect(() => {
    void dispatch(fetchProjects(sortParams));
    void dispatch(fetchClients());
  }, [dispatch, sortParams]);

  const clientMap = useMemo(
    () => new Map(clients.map((c) => [c.id, c.nome])),
    [clients],
  );

  const columns: GridColDef<ProjectResponse>[] = [
    { field: 'titulo', headerName: 'Título', flex: 1, minWidth: 160 },
    {
      field: 'clienteId',
      headerName: 'Cliente',
      flex: 1,
      minWidth: 140,
      valueGetter: (_, row) =>
        row.clienteId != null ? (clientMap.get(row.clienteId) ?? '—') : '—',
    },
    {
      field: 'valorTotal',
      headerName: 'Valor',
      width: 130,
      valueFormatter: (value) => formatCurrency(value as number),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 140,
      renderCell: ({ value }) => (
        <StatusChip
          label={projectStatusLabels[value as keyof typeof projectStatusLabels]}
          status={value as string}
        />
      ),
    },
    {
      field: 'dataInicio',
      headerName: 'Início',
      width: 120,
      valueFormatter: (value) => formatDate(value as string | null),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 140,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} className="row-actions-cell">
          <IconButton
            size="small"
            title="Movimentações financeiras"
            onClick={stopRowClick(() => navigate(`/projetos/${row.id}`))}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={stopRowClick(() => { setSelected(row); setFormOpen(true); })}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={stopRowClick(() => { setSelected(row); setDeleteOpen(true); })}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  const handleSubmit = async (data: ProjectFormData) => {
    const payload = {
      ...data,
      budgetId: data.budgetId ? Number(data.budgetId) : undefined,
      dataInicio: data.dataInicio || undefined,
      dataFimPrevista: data.dataFimPrevista || undefined,
    };
    const result = selected
      ? await dispatch(updateProject({ id: selected.id, data: payload }))
      : await dispatch(createProject(payload));

    if (createProject.fulfilled.match(result) || updateProject.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Projeto salvo com sucesso', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteProject(selected.id));
    if (deleteProject.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Projeto excluído', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  return (
    <>
      <PageHeader
        title="Projetos"
        subtitle="Acompanhe projetos e entregas"
        actionButton={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => { setSelected(null); setFormOpen(true); }}
          >
            Novo projeto
          </Button>
        }
      />

      <VirtualizedTable
        rows={items}
        columns={columns}
        loading={loading}
        sortingMode="server"
        sortModel={sortModel}
        onSortModelChange={handleSortModelChange}
        emptyTitle="Nenhum projeto"
        emptyDescription="Crie um projeto ou converta um orçamento aprovado."
        onRowClick={(params, event) =>
          openRowDetail(params, event, (row) => {
            setDetailItem(row);
            setDetailOpen(true);
          })
        }
      />

      <RecordDetailDialog
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        title={detailItem?.titulo ?? ''}
        subtitle={
          detailItem?.clienteId != null ? clientMap.get(detailItem.clienteId) : undefined
        }
        badge={
          detailItem ? (
            <StatusChip
              label={projectStatusLabels[detailItem.status]}
              status={detailItem.status}
            />
          ) : undefined
        }
        maxWidth="md"
        footer={
          <>
            <Button onClick={() => setDetailOpen(false)}>Fechar</Button>
            <Button
              startIcon={<VisibilityIcon />}
              onClick={() => detailItem && navigate(`/projetos/${detailItem.id}`)}
            >
              Movimentações
            </Button>
            <Button
              variant="contained"
              startIcon={<EditIcon />}
              onClick={() => {
                if (detailItem) {
                  setSelected(detailItem);
                  setDetailOpen(false);
                  setFormOpen(true);
                }
              }}
            >
              Editar
            </Button>
          </>
        }
      >
        {detailItem && (
          <ProjectDetailContent
            project={detailItem}
            clientName={
              detailItem.clienteId != null ? clientMap.get(detailItem.clienteId) : undefined
            }
          />
        )}
      </RecordDetailDialog>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar projeto' : 'Novo projeto'}</DialogTitle>
        <ProjectForm
          clients={clients}
          defaultValues={selected ?? undefined}
          loading={saving}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
        />
      </Dialog>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir projeto"
        message={`Deseja excluir o projeto "${selected?.titulo}"?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
