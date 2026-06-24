import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { Button, Dialog, DialogTitle, IconButton, Stack } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { BudgetForm } from '@components/forms/BudgetForm';
import type { BudgetFormData } from '@components/forms/schemas';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { RecordDetailDialog } from '@components/dialogs/RecordDetailDialog';
import { BudgetDetailContent } from '@components/dialogs/details/BudgetDetailContent';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import {
  convertBudgetToProject,
  createBudget,
  deleteBudget,
  fetchBudgets,
  updateBudget,
} from '@store/slices/budget/budgetThunks';
import { fetchClients } from '@store/slices/client/clientThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { BudgetResponse } from '@app-types/response';
import { openRowDetail, stopRowClick } from '@utils/dataGrid';
import { budgetStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate } from '@utils/index';
import { budgetServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useMemo, useState } from 'react';

export function BudgetsPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.budget);
  const { items: clients } = useAppSelector((state) => state.client);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<BudgetResponse | null>(null);
  const [detailItem, setDetailItem] = useState<BudgetResponse | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(budgetServerSort);

  useEffect(() => {
    void dispatch(fetchBudgets(sortParams));
    void dispatch(fetchClients());
  }, [dispatch, sortParams]);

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
      width: 160,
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

  const handleSubmit = async (data: BudgetFormData) => {
    const payload = {
      ...data,
      dataValidade: data.dataValidade || undefined,
    };
    const result = selected
      ? await dispatch(updateBudget({ id: selected.id, data: payload }))
      : await dispatch(createBudget(payload));

    if (createBudget.fulfilled.match(result) || updateBudget.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Orçamento salvo com sucesso', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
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
      void dispatch(fetchBudgets(sortParams));
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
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
          />
        )}
      </RecordDetailDialog>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar orçamento' : 'Novo orçamento'}</DialogTitle>
        <BudgetForm
          clients={clients}
          defaultValues={selected ?? undefined}
          loading={saving}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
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
    </>
  );
}
