import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Button, Dialog, DialogTitle, IconButton, Stack } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { EmployeeForm } from '@components/forms/EmployeeForm';
import type { EmployeeFormData, FixedExpenseFormData } from '@components/forms/schemas';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { SalaryFixedExpenseDialog } from '@components/dialogs/SalaryFixedExpenseDialog';
import { RecordDetailDialog } from '@components/dialogs/RecordDetailDialog';
import { EmployeeDetailContent } from '@components/dialogs/details/EmployeeDetailContent';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import {
  createEmployee,
  deleteEmployee,
  fetchEmployees,
  updateEmployee,
} from '@store/slices/employee/employeeThunks';
import { createFixedExpense } from '@store/slices/fixedExpense/fixedExpenseThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { EmployeeResponse } from '@app-types/response';
import { openRowDetail, stopRowClick } from '@utils/dataGrid';
import { tipoContratacaoLabels } from '@utils/statusLabels';
import { formatCurrency } from '@utils/index';
import { employeeServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useState } from 'react';

export function EmployeesPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.employee);
  const { saving: fixedExpenseSaving } = useAppSelector((state) => state.fixedExpense);
  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [salaryFixedExpenseOpen, setSalaryFixedExpenseOpen] = useState(false);
  const [newEmployeeWithSalary, setNewEmployeeWithSalary] = useState<EmployeeResponse | null>(null);
  const [selected, setSelected] = useState<EmployeeResponse | null>(null);
  const [detailItem, setDetailItem] = useState<EmployeeResponse | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(employeeServerSort);

  useEffect(() => {
    void dispatch(fetchEmployees(sortParams));
  }, [dispatch, sortParams]);

  const columns: GridColDef<EmployeeResponse>[] = [
    { field: 'nome', headerName: 'Nome', flex: 1, minWidth: 160 },
    { field: 'email', headerName: 'E-mail', flex: 1, minWidth: 180 },
    { field: 'cargo', headerName: 'Cargo', width: 140 },
    {
      field: 'tipoContratacao',
      headerName: 'Contratação',
      width: 130,
      renderCell: ({ value }) => (
        <StatusChip label={tipoContratacaoLabels[value as string] ?? String(value)} />
      ),
    },
    {
      field: 'salarioBase',
      headerName: 'Salário base',
      width: 140,
      valueFormatter: (value) => (value != null ? formatCurrency(value as number) : '—'),
    },
    {
      field: 'ativo',
      headerName: 'Status',
      width: 100,
      renderCell: ({ value }) => (
        <StatusChip label={value ? 'Ativo' : 'Inativo'} status={value ? 'PAGO' : 'CANCELADO'} />
      ),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 100,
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

  const handleSubmit = async (data: EmployeeFormData) => {
    const payload = {
      ...data,
      salarioBase: Number.isNaN(data.salarioBase) ? undefined : data.salarioBase,
    };
    const result = selected
      ? await dispatch(updateEmployee({ id: selected.id, data: payload }))
      : await dispatch(createEmployee(payload));

    if (createEmployee.fulfilled.match(result) || updateEmployee.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Funcionário salvo com sucesso', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);

      if (
        createEmployee.fulfilled.match(result) &&
        result.payload.salarioBase != null &&
        result.payload.salarioBase > 0
      ) {
        setNewEmployeeWithSalary(result.payload);
        setSalaryFixedExpenseOpen(true);
      }
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleSalaryFixedExpenseSubmit = async (data: FixedExpenseFormData) => {
    const payload = {
      ...data,
      category: data.category || undefined,
      employeeId: data.employeeId || undefined,
    };
    const result = await dispatch(createFixedExpense(payload));

    if (createFixedExpense.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Despesa fixa de salário criada', severity: 'success' }));
      setSalaryFixedExpenseOpen(false);
      setNewEmployeeWithSalary(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteEmployee(selected.id));
    if (deleteEmployee.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Funcionário excluído', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  return (
    <>
      <PageHeader
        title="Funcionários"
        subtitle="Gerencie sua equipe e custos"
        actionButton={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => { setSelected(null); setFormOpen(true); }}
          >
            Novo funcionário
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
        emptyTitle="Nenhum funcionário"
        emptyDescription="Cadastre membros da equipe para vincular ao fluxo de caixa."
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
        title={detailItem?.nome ?? ''}
        subtitle={detailItem?.cargo ?? detailItem?.email}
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
        {detailItem && <EmployeeDetailContent employee={detailItem} />}
      </RecordDetailDialog>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar funcionário' : 'Novo funcionário'}</DialogTitle>
        <EmployeeForm
          defaultValues={selected ?? undefined}
          loading={saving}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
        />
      </Dialog>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir funcionário"
        message={`Deseja excluir "${selected?.nome}"?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />

      <SalaryFixedExpenseDialog
        open={salaryFixedExpenseOpen}
        employee={newEmployeeWithSalary}
        saving={fixedExpenseSaving}
        onSubmit={handleSalaryFixedExpenseSubmit}
        onClose={() => {
          setSalaryFixedExpenseOpen(false);
          setNewEmployeeWithSalary(null);
        }}
      />
    </>
  );
}
