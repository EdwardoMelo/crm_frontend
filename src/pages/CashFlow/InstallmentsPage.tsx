import AddIcon from '@mui/icons-material/Add';
import CancelIcon from '@mui/icons-material/Cancel';
import { Button, Dialog, DialogTitle, IconButton, Stack } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { CashFlowSubNav } from '@components/cashflow/CashFlowSubNav';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { InstallmentPlanForm } from '@components/forms/InstallmentPlanForm';
import type { InstallmentPlanFormData } from '@components/forms/schemas';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { fetchClients } from '@store/slices/client/clientThunks';
import {
  cancelInstallmentPlan,
  createInstallmentPlan,
  fetchInstallmentPlans,
} from '@store/slices/installment/installmentThunks';
import { fetchProjects } from '@store/slices/project/projectThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { InstallmentPlanResponse } from '@app-types/response';
import { stopRowClick } from '@utils/dataGrid';
import { cashFlowTypeLabels, installmentPlanStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate } from '@utils/index';
import { installmentServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useState } from 'react';

export function InstallmentsPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.installment);
  const { items: clients } = useAppSelector((state) => state.client);
  const { items: projects } = useAppSelector((state) => state.project);

  const [formOpen, setFormOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [selected, setSelected] = useState<InstallmentPlanResponse | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(installmentServerSort);

  useEffect(() => {
    void dispatch(fetchInstallmentPlans(sortParams));
    void dispatch(fetchClients());
    void dispatch(fetchProjects());
  }, [dispatch, sortParams]);

  const columns: GridColDef<InstallmentPlanResponse>[] = [
    { field: 'description', headerName: 'Descrição', flex: 1, minWidth: 160 },
    {
      field: 'type',
      headerName: 'Tipo',
      width: 100,
      valueFormatter: (v) => cashFlowTypeLabels[v as keyof typeof cashFlowTypeLabels],
    },
    {
      field: 'totalAmount',
      headerName: 'Total',
      width: 120,
      valueFormatter: (v) => formatCurrency(v as number),
    },
    { field: 'installmentCount', headerName: 'Parcelas', width: 90 },
    {
      field: 'firstDueDate',
      headerName: '1º vencimento',
      width: 120,
      valueFormatter: (v) => formatDate(v as string),
    },
    {
      field: 'category',
      headerName: 'Categoria',
      width: 160,
      valueFormatter: (v) => (v as string | null) ?? '—',
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 110,
      renderCell: ({ value }) => (
        <StatusChip
          label={installmentPlanStatusLabels[value as keyof typeof installmentPlanStatusLabels]}
          status={value === 'ACTIVE' ? 'PENDENTE' : value === 'COMPLETED' ? 'PAGO' : 'CANCELADO'}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 80,
      sortable: false,
      renderCell: ({ row }) =>
        row.status === 'ACTIVE' ? (
          <Stack direction="row" className="row-actions-cell">
            <IconButton
              size="small"
              color="error"
              title="Cancelar parcelamento"
              onClick={stopRowClick(() => {
                setSelected(row);
                setCancelOpen(true);
              })}
            >
              <CancelIcon fontSize="small" />
            </IconButton>
          </Stack>
        ) : null,
    },
  ];

  const handleSubmit = async (data: InstallmentPlanFormData) => {
    const payload = {
      ...data,
      category: data.category || undefined,
      interestRatePercent: data.interestRatePercent || undefined,
      clientId: data.clientId || undefined,
      projectId: data.projectId || undefined,
    };
    const result = await dispatch(createInstallmentPlan(payload));
    if (createInstallmentPlan.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Parcelamento criado', severity: 'success' }));
      setFormOpen(false);
      void dispatch(fetchInstallmentPlans(sortParams));
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleCancel = async () => {
    if (!selected) return;
    const result = await dispatch(cancelInstallmentPlan(selected.id));
    if (cancelInstallmentPlan.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Parcelamento cancelado', severity: 'success' }));
      setCancelOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  return (
    <>
      <CashFlowSubNav />
      <PageHeader
        title="Parcelamentos"
        subtitle="Vendas ou saídas com pagamento diluído em parcelas"
        actionButton={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormOpen(true)}>
            Novo parcelamento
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
      />
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Novo parcelamento</DialogTitle>
        <InstallmentPlanForm
          saving={saving}
          clients={clients}
          projects={projects}
          onSubmit={handleSubmit}
          onClose={() => setFormOpen(false)}
        />
      </Dialog>
      <ConfirmDialog
        open={cancelOpen}
        title="Cancelar parcelamento"
        message={`Cancelar "${selected?.description}"? Parcelas pendentes serão canceladas.`}
        onConfirm={handleCancel}
        onCancel={() => setCancelOpen(false)}
      />
    </>
  );
}
