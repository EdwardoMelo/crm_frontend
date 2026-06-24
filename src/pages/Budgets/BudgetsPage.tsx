import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import EmailIcon from '@mui/icons-material/Email';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { Button, Dialog, DialogTitle, IconButton, Stack } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { BudgetForm, type BudgetFileAction } from '@components/forms/BudgetForm';
import type { BudgetFormData } from '@components/forms/schemas';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { BudgetSendEmailDialog } from '@components/dialogs/BudgetSendEmailDialog';
import { ConversionCashFlowDialog } from '@components/dialogs/ConversionCashFlowDialog';
import { RecordDetailDialog } from '@components/dialogs/RecordDetailDialog';
import { BudgetDetailContent } from '@components/dialogs/details/BudgetDetailContent';
import type { CashFlowFormData } from '@components/forms/schemas';
import type { CashFlowInvoiceAction } from '@components/forms/CashFlowForm';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import {
  convertBudgetToProject,
  createBudget,
  deleteBudget,
  fetchBudgets,
  updateBudget,
} from '@store/slices/budget/budgetThunks';
import { createCashFlow } from '@store/slices/cashflow/cashFlowThunks';
import { fetchClients } from '@store/slices/client/clientThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { BudgetFileResponse, BudgetResponse, ProjectResponse } from '@app-types/response';
import { BudgetService } from '@services/BudgetService';
import { CashFlowService } from '@services/CashFlowService';
import { getErrorMessage } from '@utils/index';
import { openRowDetail, stopRowClick } from '@utils/dataGrid';
import { budgetStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate } from '@utils/index';
import { budgetServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useMemo, useState } from 'react';

export function BudgetsPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.budget);
  const { saving: cashFlowSaving } = useAppSelector((state) => state.cashflow);
  const { items: clients } = useAppSelector((state) => state.client);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const [conversionCashFlowOpen, setConversionCashFlowOpen] = useState(false);
  const [convertedProject, setConvertedProject] = useState<ProjectResponse | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<BudgetResponse | null>(null);
  const [detailItem, setDetailItem] = useState<BudgetResponse | null>(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailBudget, setEmailBudget] = useState<BudgetResponse | null>(null);
  const [detailFile, setDetailFile] = useState<BudgetFileResponse | null>(null);
  const [formFile, setFormFile] = useState<BudgetFileResponse | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(budgetServerSort);

  const canSendEmail = (status: BudgetResponse['status']) =>
    status !== 'CANCELADO' && status !== 'REPROVADO' && status !== 'CONVERTIDO';

  const openEmailDialog = (budget: BudgetResponse) => {
    setEmailBudget(budget);
    setEmailOpen(true);
  };

  useEffect(() => {
    void dispatch(fetchBudgets(sortParams));
    void dispatch(fetchClients());
  }, [dispatch, sortParams]);

  useEffect(() => {
    if (!detailItem) {
      setDetailFile(null);
      return;
    }
    void BudgetService.getFile(detailItem.id)
      .then(setDetailFile)
      .catch(() => setDetailFile(null));
  }, [detailItem]);

  useEffect(() => {
    if (!formOpen || !selected) {
      setFormFile(null);
      return;
    }
    void BudgetService.getFile(selected.id)
      .then(setFormFile)
      .catch(() => setFormFile(null));
  }, [formOpen, selected]);

  const clientMap = useMemo(
    () => new Map(clients.map((c) => [c.id, c.nome])),
    [clients],
  );

  const columns: GridColDef<BudgetResponse>[] = [
    { field: 'titulo', headerName: 'Título', flex: 1, minWidth: 160 },
    {
      field: 'clienteId',
      headerName: 'Cliente',
      flex: 1,
      minWidth: 140,
      valueGetter: (_, row) => clientMap.get(row.clienteId) ?? '—',
    },
    {
      field: 'valor',
      headerName: 'Valor',
      width: 130,
      valueFormatter: (value) => formatCurrency(value as number),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: ({ value }) => (
        <StatusChip
          label={budgetStatusLabels[value as keyof typeof budgetStatusLabels]}
          status={value as string}
        />
      ),
    },
    {
      field: 'dataValidade',
      headerName: 'Validade',
      width: 120,
      valueFormatter: (value) => formatDate(value as string | null),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 200,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} className="row-actions-cell">
          <IconButton size="small" onClick={stopRowClick(() => { setSelected(row); setFormOpen(true); })}>
            <EditIcon fontSize="small" />
          </IconButton>
          {canSendEmail(row.status) && (
            <IconButton
              size="small"
              color="primary"
              title="Enviar por e-mail"
              onClick={stopRowClick(() => openEmailDialog(row))}
            >
              <EmailIcon fontSize="small" />
            </IconButton>
          )}
          {row.status !== 'CONVERTIDO' && (
            <IconButton
              size="small"
              color="primary"
              title="Converter para projeto"
              onClick={stopRowClick(() => { setSelected(row); setConvertOpen(true); })}
            >
              <SwapHorizIcon fontSize="small" />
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

  const handleSubmit = async (data: BudgetFormData, fileAction?: BudgetFileAction) => {
    const payload = {
      ...data,
      dataValidade: data.dataValidade || undefined,
    };
    const result = selected
      ? await dispatch(updateBudget({ id: selected.id, data: payload }))
      : await dispatch(createBudget(payload));

    if (!createBudget.fulfilled.match(result) && !updateBudget.fulfilled.match(result)) {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
      return;
    }

    const budgetId = selected?.id ?? (result.payload as BudgetResponse).id;

    try {
      if (fileAction?.file) {
        await BudgetService.uploadFile(budgetId, fileAction.file);
      } else if (fileAction?.remove) {
        await BudgetService.deleteFile(budgetId);
      }
    } catch (error) {
      dispatch(showNotification({ message: getErrorMessage(error), severity: 'error' }));
      return;
    }

    dispatch(showNotification({ message: 'Orçamento salvo com sucesso', severity: 'success' }));
    setFormOpen(false);
    setSelected(null);
    setFormFile(null);
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteBudget(selected.id));
    if (deleteBudget.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Orçamento excluído', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleConvert = async () => {
    if (!selected) return;
    const result = await dispatch(convertBudgetToProject(selected.id));
    if (convertBudgetToProject.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Orçamento convertido em projeto', severity: 'success' }));
      setConvertOpen(false);
      setSelected(null);
      setConvertedProject(result.payload);
      setConversionCashFlowOpen(true);
      void dispatch(fetchBudgets(sortParams));
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleConversionCashFlowSubmit = async (
    data: CashFlowFormData,
    invoice?: CashFlowInvoiceAction,
  ) => {
    const payload = {
      ...data,
      projectId: data.projectId ? Number(data.projectId) : undefined,
      clientId: data.clientId ? Number(data.clientId) : undefined,
      employeeId: data.employeeId ? Number(data.employeeId) : undefined,
      dataPagamento: data.dataPagamento || undefined,
      categoria: data.categoria || undefined,
    };
    const result = await dispatch(createCashFlow(payload));

    if (!createCashFlow.fulfilled.match(result)) {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
      return;
    }

    try {
      if (invoice?.file) {
        await CashFlowService.uploadNotaFiscal(result.payload.id, invoice.file);
      }
    } catch (error) {
      dispatch(showNotification({ message: getErrorMessage(error), severity: 'error' }));
      return;
    }

    dispatch(showNotification({ message: 'Movimentação criada com sucesso', severity: 'success' }));
    setConversionCashFlowOpen(false);
    setConvertedProject(null);
  };

  return (
    <>
      <PageHeader
        title="Orçamentos"
        subtitle="Crie e acompanhe propostas comerciais"
        actionButton={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => { setSelected(null); setFormOpen(true); }}
          >
            Novo orçamento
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
        emptyTitle="Nenhum orçamento"
        emptyDescription="Crie seu primeiro orçamento para um cliente."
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
        subtitle={detailItem ? clientMap.get(detailItem.clienteId) : undefined}
        badge={
          detailItem ? (
            <StatusChip
              label={budgetStatusLabels[detailItem.status]}
              status={detailItem.status}
            />
          ) : undefined
        }
        maxWidth="md"
        footer={
          <>
            <Button onClick={() => setDetailOpen(false)}>Fechar</Button>
            {detailItem && canSendEmail(detailItem.status) && (
              <Button
                startIcon={<EmailIcon />}
                onClick={() => {
                  openEmailDialog(detailItem);
                  setDetailOpen(false);
                }}
              >
                Enviar e-mail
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
        {detailItem && (
          <BudgetDetailContent
            budget={detailItem}
            clientName={clientMap.get(detailItem.clienteId)}
            arquivo={detailFile}
          />
        )}
      </RecordDetailDialog>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar orçamento' : 'Novo orçamento'}</DialogTitle>
        <BudgetForm
          key={selected?.id ?? 'new'}
          clients={clients}
          defaultValues={selected ?? undefined}
          existingFile={formFile}
          loading={saving}
          onSubmit={(data, fileAction) => void handleSubmit(data, fileAction)}
          onCancel={() => {
            setFormOpen(false);
            setFormFile(null);
          }}
        />
      </Dialog>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir orçamento"
        message={`Deseja excluir o orçamento "${selected?.titulo}"?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />

      <ConfirmDialog
        open={convertOpen}
        title="Converter para projeto"
        message={`Deseja converter o orçamento "${selected?.titulo}" em um projeto?`}
        confirmLabel="Converter"
        loading={saving}
        onConfirm={handleConvert}
        onCancel={() => setConvertOpen(false)}
      />

      <ConversionCashFlowDialog
        open={conversionCashFlowOpen}
        project={convertedProject}
        saving={cashFlowSaving}
        onSubmit={handleConversionCashFlowSubmit}
        onClose={() => {
          setConversionCashFlowOpen(false);
          setConvertedProject(null);
        }}
      />

      <BudgetSendEmailDialog
        open={emailOpen}
        budget={emailBudget}
        onClose={() => {
          setEmailOpen(false);
          setEmailBudget(null);
        }}
        onSent={() => {
          dispatch(showNotification({ message: 'E-mail enviado com sucesso', severity: 'success' }));
          void dispatch(fetchBudgets(sortParams));
        }}
      />
    </>
  );
}
