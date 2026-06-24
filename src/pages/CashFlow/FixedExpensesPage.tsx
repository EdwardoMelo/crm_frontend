import AddIcon from '@mui/icons-material/Add';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Button, Dialog, DialogTitle, IconButton, Stack } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { CashFlowSubNav } from '@components/cashflow/CashFlowSubNav';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { RenewFixedItemDialog } from '@components/dialogs/RenewFixedItemDialog';
import { FixedExpenseForm } from '@components/forms/FixedExpenseForm';
import type { FixedExpenseFormData } from '@components/forms/schemas';
import type { RenewFixedItemFormData } from '@components/forms/schemas';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { fetchEmployees } from '@store/slices/employee/employeeThunks';
import {
  createFixedExpense,
  deleteFixedExpense,
  fetchFixedExpenses,
  renewFixedExpense,
  updateFixedExpense,
} from '@store/slices/fixedExpense/fixedExpenseThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { FixedExpenseResponse } from '@app-types/response';
import { stopRowClick } from '@utils/dataGrid';
import { fixedItemLifecycleLabels, getFixedItemLifecycleColor } from '@utils/statusLabels';
import { formatCurrency, formatDate } from '@utils/index';
import { fixedExpenseServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useMemo, useState } from 'react';

export function FixedExpensesPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.fixedExpense);
  const { items: employees } = useAppSelector((state) => state.employee);

  const [formOpen, setFormOpen] = useState(false);
  const [renewOpen, setRenewOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<FixedExpenseResponse | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(fixedExpenseServerSort);

  useEffect(() => {
    void dispatch(fetchFixedExpenses(sortParams));
    void dispatch(fetchEmployees());
  }, [dispatch, sortParams]);

  const employeeMap = useMemo(() => new Map(employees.map((e) => [e.id, e.nome])), [employees]);

  const columns: GridColDef<FixedExpenseResponse>[] = [
    { field: 'description', headerName: 'Descrição', flex: 1, minWidth: 160 },
    {
      field: 'amount',
      headerName: 'Valor',
      width: 120,
      valueFormatter: (v) => formatCurrency(v as number),
    },
    {
      field: 'category',
      headerName: 'Categoria',
      width: 160,
      valueFormatter: (v) => (v as string | null) ?? '—',
    },
    {
      field: 'lifecycleStatus',
      headerName: 'Vigência',
      width: 140,
      renderCell: ({ row }) => (
        <StatusChip
          label={fixedItemLifecycleLabels[row.lifecycleStatus]}
          color={getFixedItemLifecycleColor(row.lifecycleStatus)}
        />
      ),
    },
    {
      field: 'startsOn',
      headerName: 'Início',
      width: 110,
      valueFormatter: (v) => formatDate(v as string),
    },
    {
      field: 'endsOn',
      headerName: 'Fim',
      width: 110,
      valueFormatter: (v) => formatDate(v as string),
    },
    {
      field: 'employeeId',
      headerName: 'Funcionário',
      width: 140,
      valueFormatter: (v) => (v ? (employeeMap.get(v as number) ?? '—') : '—'),
    },
    {
      field: 'active',
      headerName: 'Ativo',
      width: 90,
      renderCell: ({ value }) => (
        <StatusChip label={value ? 'Sim' : 'Não'} status={value ? 'PAGO' : 'CANCELADO'} />
      ),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 130,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} className="row-actions-cell">
          {row.renewalEligible && (
            <IconButton
              size="small"
              color="warning"
              title="Renovar"
              onClick={stopRowClick(() => {
                setSelected(row);
                setRenewOpen(true);
              })}
            >
              <AutorenewIcon fontSize="small" />
            </IconButton>
          )}
          <IconButton
            size="small"
            onClick={stopRowClick(() => {
              setSelected(row);
              setFormOpen(true);
            })}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={stopRowClick(() => {
              setSelected(row);
              setDeleteOpen(true);
            })}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  const handleSubmit = async (data: FixedExpenseFormData) => {
    if (selected) {
      const { startsOn: _startsOn, endsOn: _endsOn, ...updateData } = data;
      const payload = {
        ...updateData,
        category: data.category || undefined,
        employeeId: data.employeeId || undefined,
      };
      const result = await dispatch(updateFixedExpense({ id: selected.id, data: payload }));
      if (updateFixedExpense.fulfilled.match(result)) {
        dispatch(showNotification({ message: 'Despesa fixa salva', severity: 'success' }));
        setFormOpen(false);
        setSelected(null);
      } else {
        dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
      }
      return;
    }

    const payload = {
      ...data,
      category: data.category || undefined,
      employeeId: data.employeeId || undefined,
    };
    const result = await dispatch(createFixedExpense(payload));

    if (createFixedExpense.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Despesa fixa salva', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleRenew = async (data: RenewFixedItemFormData) => {
    if (!selected) return;
    const result = await dispatch(renewFixedExpense({ id: selected.id, data }));
    if (renewFixedExpense.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Renovação criada com sucesso', severity: 'success' }));
      setRenewOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteFixedExpense(selected.id));
    if (deleteFixedExpense.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Despesa fixa excluída', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
    }
  };

  return (
    <>
      <CashFlowSubNav />
      <PageHeader
        title="Despesas fixas"
        subtitle="Compromissos mensais recorrentes com geração automática no fluxo de caixa"
        actionButton={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setSelected(null);
              setFormOpen(true);
            }}
          >
            Nova despesa fixa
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
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{selected ? 'Editar despesa fixa' : 'Nova despesa fixa'}</DialogTitle>
        <FixedExpenseForm
          open={formOpen}
          saving={saving}
          employees={employees}
          defaultValues={selected ?? undefined}
          onSubmit={handleSubmit}
          onClose={() => setFormOpen(false)}
        />
      </Dialog>
      <Dialog open={renewOpen} onClose={() => setRenewOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Renovar despesa fixa</DialogTitle>
        <RenewFixedItemDialog
          item={selected}
          saving={saving}
          onSubmit={handleRenew}
          onClose={() => setRenewOpen(false)}
        />
      </Dialog>
      <ConfirmDialog
        open={deleteOpen}
        title="Excluir despesa fixa"
        message={`Excluir "${selected?.description}"? Lançamentos pendentes serão cancelados.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
