import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import EmailIcon from '@mui/icons-material/Email';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import { CampaignDialog } from '@components/dialogs/CampaignDialog';
import { CampaignProgressDialog } from '@components/dialogs/CampaignProgressDialog';
import { ClientSalesChart } from '@components/charts/ClientSalesChart';
import { StatCard } from '@components/cards/StatCard';
import { ClientForm } from '@components/forms/ClientForm';
import type { ClientFormData } from '@components/forms/schemas';
import { PageHeader } from '@components/common/PageHeader';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { RecordDetailDialog } from '@components/dialogs/RecordDetailDialog';
import { ClientDetailContent } from '@components/dialogs/details/ClientDetailContent';
import { ValueMetricBar } from '@components/tables/ValueMetricBar';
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
import { EMPTY_ROW_SELECTION, openRowDetail, resolveSelectedIds, stopRowClick } from '@utils/dataGrid';
import { formatCurrency, formatDate } from '@utils/index';
import { clientServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useMemo, useState } from 'react';

function conversionRate(orcado: number, vendido: number): string {
  if (orcado <= 0) return '—';
  return `${Math.round((vendido / orcado) * 100)}%`;
}

export function ClientsPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.client);
  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<ClientResponse | null>(null);
  const [detailItem, setDetailItem] = useState<ClientResponse | null>(null);
  const [selectionModel, setSelectionModel] = useState<GridRowSelectionModel>(EMPTY_ROW_SELECTION);
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [progressCampaignId, setProgressCampaignId] = useState<number | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(clientServerSort);

  const selectedIds = useMemo(
    () => resolveSelectedIds(selectionModel, items.map((item) => item.id)),
    [selectionModel, items],
  );

  useEffect(() => {
    void dispatch(fetchClients(sortParams));
  }, [dispatch, sortParams]);

  const { maxOrcado, maxVendido, totalOrcado, totalVendido } = useMemo(() => {
    let maxO = 0;
    let maxV = 0;
    let totalO = 0;
    let totalV = 0;
    items.forEach((client) => {
      maxO = Math.max(maxO, client.valorOrcado);
      maxV = Math.max(maxV, client.valorVendido);
      totalO += client.valorOrcado;
      totalV += client.valorVendido;
    });
    return { maxOrcado: maxO, maxVendido: maxV, totalOrcado: totalO, totalVendido: totalV };
  }, [items]);

  const columns: GridColDef<ClientResponse>[] = [
    { field: 'nome', headerName: 'Nome', flex: 1, minWidth: 150 },
    { field: 'email', headerName: 'E-mail', flex: 1, minWidth: 170 },
    { field: 'empresa', headerName: 'Empresa', width: 130 },
    {
      field: 'valorOrcado',
      headerName: 'Orçado',
      width: 140,
      sortable: true,
      renderCell: ({ row }) => (
        <ValueMetricBar
          value={row.valorOrcado}
          maxValue={maxOrcado}
          color="#F59E0B"
          label="Orçado"
        />
      ),
    },
    {
      field: 'valorVendido',
      headerName: 'Vendido',
      width: 140,
      sortable: true,
      renderCell: ({ row }) => (
        <ValueMetricBar
          value={row.valorVendido}
          maxValue={maxVendido}
          color="#10B981"
          label="Vendido"
        />
      ),
    },
    {
      field: 'taxaConversao',
      headerName: 'Conversão',
      width: 100,
      sortable: false,
      valueGetter: (_, row) => (row.valorOrcado > 0 ? row.valorVendido / row.valorOrcado : 0),
      renderCell: ({ row }) => (
        <Typography variant="body2" color="text.secondary">
          {conversionRate(row.valorOrcado, row.valorVendido)}
        </Typography>
      ),
    },
    {
      field: 'createdAt',
      headerName: 'Criado em',
      width: 110,
      valueFormatter: (value) => formatDate(value as string),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 130,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} className="row-actions-cell">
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

  const handleSubmit = async (data: ClientFormData) => {
    const result = selected
      ? await dispatch(updateClient({ id: selected.id, data }))
      : await dispatch(createClient(data));

    if (createClient.fulfilled.match(result) || updateClient.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Cliente salvo com sucesso', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);
      void dispatch(fetchClients(sortParams));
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
        subtitle="Acompanhe orçamentos enviados e vendas fechadas por cliente"
        actionButton={
          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              startIcon={<EmailIcon />}
              disabled={selectedIds.length === 0}
              onClick={() => setCampaignOpen(true)}
            >
              Campanha de e-mails
              {selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => { setSelected(null); setFormOpen(true); }}
            >
              Novo cliente
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Total orçado" value={formatCurrency(totalOrcado)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Total vendido" value={formatCurrency(totalVendido)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Conversão geral"
            value={conversionRate(totalOrcado, totalVendido)}
            subtitle="Vendido ÷ orçado"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Clientes sem fechamento"
            value={
              items.filter((c) => c.valorOrcado > 0 && c.valorVendido === 0).length
            }
            subtitle="Orçam mas não fecharam"
          />
        </Grid>
      </Grid>

      <ClientSalesChart clients={items} />

      <Card>
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
          <Box sx={{ px: 2, pt: 2, pb: 1, display: 'flex', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: '#F59E0B' }} />
              <Typography variant="caption" color="text.secondary">
                Orçado (status enviado)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: '#10B981' }} />
              <Typography variant="caption" color="text.secondary">
                Vendido (projetos planejados, em andamento ou concluídos)
              </Typography>
            </Box>
          </Box>
          <VirtualizedTable
            rows={items}
            columns={columns}
            loading={loading}
            sortingMode="server"
            sortModel={sortModel}
            onSortModelChange={handleSortModelChange}
            checkboxSelection
            rowSelectionModel={selectionModel}
            onRowSelectionModelChange={setSelectionModel}
            emptyTitle="Nenhum cliente cadastrado"
            emptyDescription="Comece adicionando seu primeiro cliente."
            height={560}
            onRowClick={(params, event) =>
              openRowDetail(params, event, (row) => {
                setDetailItem(row);
                setDetailOpen(true);
              })
            }
          />
        </CardContent>
      </Card>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar cliente' : 'Novo cliente'}</DialogTitle>
        <ClientForm
          defaultValues={selected ?? undefined}
          loading={saving}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
        />
      </Dialog>

      <RecordDetailDialog
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        title={detailItem?.nome ?? ''}
        subtitle={detailItem?.empresa ?? detailItem?.email}
        maxWidth="md"
        footer={
          <>
            <Button onClick={() => setDetailOpen(false)}>Fechar</Button>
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
        {detailItem && <ClientDetailContent client={detailItem} />}
      </RecordDetailDialog>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir cliente"
        message={`Deseja excluir o cliente "${selected?.nome}"? Esta ação não pode ser desfeita.`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />

      <CampaignDialog
        open={campaignOpen}
        recipientType="CLIENT"
        recipientIds={selectedIds}
        onClose={() => setCampaignOpen(false)}
        onStarted={(campaignId) => {
          setCampaignOpen(false);
          setSelectionModel(EMPTY_ROW_SELECTION);
          setProgressCampaignId(campaignId);
          dispatch(
            showNotification({ message: 'Campanha iniciada. Acompanhe o envio.', severity: 'success' }),
          );
        }}
      />

      <CampaignProgressDialog
        open={progressCampaignId !== null}
        campaignId={progressCampaignId}
        onClose={() => setProgressCampaignId(null)}
      />
    </>
  );
}
