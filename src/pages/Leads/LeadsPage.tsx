import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import EmailIcon from '@mui/icons-material/Email';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { Button, Dialog, DialogTitle, IconButton, Stack } from '@mui/material';
import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import { CampaignDialog } from '@components/dialogs/CampaignDialog';
import { CampaignProgressDialog } from '@components/dialogs/CampaignProgressDialog';
import { LeadForm } from '@components/forms/LeadForm';
import type { ClientFormData, LeadFormData } from '@components/forms/schemas';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { LeadConversionDialog } from '@components/dialogs/LeadConversionDialog';
import { RecordDetailDialog } from '@components/dialogs/RecordDetailDialog';
import { LeadDetailContent } from '@components/dialogs/details/LeadDetailContent';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import {
  convertLeadToClient,
  createLead,
  deleteLead,
  fetchLeads,
  updateLead,
} from '@store/slices/lead/leadThunks';
import { fetchClients } from '@store/slices/client/clientThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { LeadResponse } from '@app-types/response';
import { EMPTY_ROW_SELECTION, openRowDetail, resolveSelectedIds, stopRowClick } from '@utils/dataGrid';
import { formatDate } from '@utils/index';
import { leadStatusLabels } from '@utils/statusLabels';
import { leadServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useMemo, useState } from 'react';

export function LeadsPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.lead);
  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const [selected, setSelected] = useState<LeadResponse | null>(null);
  const [detailItem, setDetailItem] = useState<LeadResponse | null>(null);
  const [selectionModel, setSelectionModel] = useState<GridRowSelectionModel>(EMPTY_ROW_SELECTION);
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [progressCampaignId, setProgressCampaignId] = useState<number | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(leadServerSort);

  const selectedIds = useMemo(
    () => resolveSelectedIds(selectionModel, items.map((item) => item.id)),
    [selectionModel, items],
  );

  useEffect(() => {
    void dispatch(fetchLeads(sortParams));
  }, [dispatch, sortParams]);

  const columns: GridColDef<LeadResponse>[] = [
    { field: 'nome', headerName: 'Nome', flex: 1, minWidth: 150 },
    { field: 'email', headerName: 'E-mail', flex: 1, minWidth: 170, valueFormatter: (v) => (v as string | null) ?? '—' },
    { field: 'telefone', headerName: 'Telefone', width: 140, sortable: false, valueFormatter: (v) => (v as string | null) ?? '—' },
    { field: 'empresa', headerName: 'Empresa', width: 130, valueFormatter: (v) => (v as string | null) ?? '—' },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: ({ value }) => (
        <StatusChip
          label={leadStatusLabels[value as keyof typeof leadStatusLabels]}
          status={value as string}
        />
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
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} className="row-actions-cell">
          <IconButton size="small" onClick={stopRowClick(() => { setSelected(row); setFormOpen(true); })}>
            <EditIcon fontSize="small" />
          </IconButton>
          {row.status !== 'CONVERTIDO' && (
            <IconButton
              size="small"
              color="primary"
              title="Converter em cliente"
              onClick={stopRowClick(() => { setSelected(row); setConvertOpen(true); })}
            >
              <PersonAddIcon fontSize="small" />
            </IconButton>
          )}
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

  const handleSubmit = async (data: LeadFormData) => {
    const payload = { ...data, email: data.email || undefined };
    const result = selected
      ? await dispatch(updateLead({ id: selected.id, data: payload }))
      : await dispatch(createLead(payload));

    if (createLead.fulfilled.match(result) || updateLead.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Lead salvo com sucesso', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);
      void dispatch(fetchLeads(sortParams));
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteLead(selected.id));
    if (deleteLead.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Lead excluído', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleConvert = async (data: ClientFormData) => {
    if (!selected) return;
    const result = await dispatch(convertLeadToClient({ id: selected.id, data }));
    if (convertLeadToClient.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Lead convertido em cliente', severity: 'success' }));
      setConvertOpen(false);
      setSelected(null);
      void dispatch(fetchLeads(sortParams));
      void dispatch(fetchClients());
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  return (
    <>
      <PageHeader
        title="Leads"
        subtitle="Cadastre potenciais clientes e converta-os quando estiverem prontos"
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
              Novo lead
            </Button>
          </Stack>
        }
      />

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
        emptyTitle="Nenhum lead cadastrado"
        emptyDescription="Comece adicionando seu primeiro lead."
        onRowClick={(params, event) =>
          openRowDetail(params, event, (row) => {
            setDetailItem(row);
            setDetailOpen(true);
          })
        }
      />

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar lead' : 'Novo lead'}</DialogTitle>
        <LeadForm
          key={selected?.id ?? 'new'}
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
        subtitle={detailItem?.empresa ?? detailItem?.email ?? undefined}
        badge={
          detailItem ? (
            <StatusChip label={leadStatusLabels[detailItem.status]} status={detailItem.status} />
          ) : undefined
        }
        maxWidth="md"
        footer={
          <>
            <Button onClick={() => setDetailOpen(false)}>Fechar</Button>
            {detailItem && detailItem.status !== 'CONVERTIDO' && (
              <Button
                startIcon={<PersonAddIcon />}
                onClick={() => {
                  if (detailItem) {
                    setSelected(detailItem);
                    setDetailOpen(false);
                    setConvertOpen(true);
                  }
                }}
              >
                Converter em cliente
              </Button>
            )}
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
        {detailItem && <LeadDetailContent lead={detailItem} />}
      </RecordDetailDialog>

      <LeadConversionDialog
        open={convertOpen}
        lead={selected}
        saving={saving}
        onSubmit={handleConvert}
        onClose={() => { setConvertOpen(false); setSelected(null); }}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir lead"
        message={`Deseja excluir o lead "${selected?.nome}"? Esta ação não pode ser desfeita.`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />

      <CampaignDialog
        open={campaignOpen}
        recipientType="LEAD"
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
