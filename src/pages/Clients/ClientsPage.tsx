import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Stack, Typography } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { ClientForm } from '@components/forms/ClientForm';
import type { ClientFormData } from '@components/forms/schemas';
import { PageHeader } from '@components/common/PageHeader';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import {
  createClient,
  deleteClient,
  fetchClients,
  updateClient,
} from '@store/slices/client/clientThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { ClientResponse } from '@app-types/response';
import { formatDate } from '@utils/index';
import { useEffect, useState } from 'react';

export function ClientsPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.client);
  const [formOpen, setFormOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<ClientResponse | null>(null);

  useEffect(() => {
    void dispatch(fetchClients());
  }, [dispatch]);

  const columns: GridColDef<ClientResponse>[] = [
    { field: 'nome', headerName: 'Nome', flex: 1, minWidth: 160 },
    { field: 'email', headerName: 'E-mail', flex: 1, minWidth: 180 },
    { field: 'telefone', headerName: 'Telefone', width: 140 },
    { field: 'empresa', headerName: 'Empresa', flex: 1, minWidth: 140 },
    {
      field: 'createdAt',
      headerName: 'Criado em',
      width: 120,
      valueFormatter: (value) => formatDate(value as string),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 140,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" onClick={() => { setSelected(row); setViewOpen(true); }}>
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => { setSelected(row); setFormOpen(true); }}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => { setSelected(row); setDeleteOpen(true); }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  const handleSubmit = async (data: ClientFormData) => {
    const result = selected
      ? await dispatch(updateClient({ id: selected.id, data }))
      : await dispatch(createClient(data));

    if (createClient.fulfilled.match(result) || updateClient.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Cliente salvo com sucesso', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteClient(selected.id));
    if (deleteClient.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Cliente excluído', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  return (
    <>
      <PageHeader
        title="Clientes"
        subtitle="Gerencie sua base de clientes"
        actionButton={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => { setSelected(null); setFormOpen(true); }}
          >
            Novo cliente
          </Button>
        }
      />

      <VirtualizedTable
        rows={items}
        columns={columns}
        loading={loading}
        emptyTitle="Nenhum cliente cadastrado"
        emptyDescription="Comece adicionando seu primeiro cliente."
      />

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar cliente' : 'Novo cliente'}</DialogTitle>
        <ClientForm
          defaultValues={selected ?? undefined}
          loading={saving}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
        />
      </Dialog>

      <Dialog open={viewOpen} onClose={() => setViewOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Detalhes do cliente</DialogTitle>
        {selected && (
          <>
            <DialogContent>
              <Typography variant="body2"><strong>Nome:</strong> {selected.nome}</Typography>
              <Typography variant="body2"><strong>E-mail:</strong> {selected.email}</Typography>
              <Typography variant="body2"><strong>Telefone:</strong> {selected.telefone ?? '—'}</Typography>
              <Typography variant="body2"><strong>Empresa:</strong> {selected.empresa ?? '—'}</Typography>
              <Typography variant="body2"><strong>Documento:</strong> {selected.documento ?? '—'}</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}><strong>Observações:</strong> {selected.observacoes ?? '—'}</Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setViewOpen(false)}>Fechar</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir cliente"
        message={`Deseja excluir o cliente "${selected?.nome}"? Esta ação não pode ser desfeita.`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
