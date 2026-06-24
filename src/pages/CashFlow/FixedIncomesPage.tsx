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
import { FixedIncomeForm } from '@components/forms/FixedIncomeForm';
import type { FixedIncomeFormData, RenewFixedItemFormData } from '@components/forms/schemas';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { fetchClients } from '@store/slices/client/clientThunks';
import {
  createFixedIncome,
  deleteFixedIncome,
  fetchFixedIncomes,
  renewFixedIncome,
  updateFixedIncome,
} from '@store/slices/fixedIncome/fixedIncomeThunks';
import { fetchProjects } from '@store/slices/project/projectThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { FixedIncomeResponse } from '@app-types/response';
import { stopRowClick } from '@utils/dataGrid';
import { fixedItemLifecycleLabels, getFixedItemLifecycleColor } from '@utils/statusLabels';
import { formatCurrency, formatDate } from '@utils/index';
import { fixedIncomeServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useMemo, useState } from 'react';

export function FixedIncomesPage() {
  const dispatch = useAppDispatch();
  const { items, loading, saving } = useAppSelector((state) => state.fixedIncome);
  const { items: clients } = useAppSelector((state) => state.client);
  const { items: projects } = useAppSelector((state) => state.project);

  const [formOpen, setFormOpen] = useState(false);
  const [renewOpen, setRenewOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<FixedIncomeResponse | null>(null);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(fixedIncomeServerSort);

  useEffect(() => {
    void dispatch(fetchFixedIncomes(sortParams));
    void dispatch(fetchClients());
    void dispatch(fetchProjects());
  }, [dispatch, sortParams]);

  const clientMap = useMemo(() => new Map(clients.map((c) => [c.id, c.nome])), [clients]);
  const projectMap = useMemo(() => new Map(projects.map((p) => [p.id, p.titulo])), [projects]);

  const columns: GridColDef<FixedIncomeResponse>[] = [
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
      field: 'clientId',
      headerName: 'Cliente',
      width: 130,
      valueFormatter: (v) => (v ? (clientMap.get(v as number) ?? '—') : '—'),
    },
    {
      field: 'projectId',
      headerName: 'Projeto',
      width: 130,
      valueFormatter: (v) => (v ? (projectMap.get(v as number) ?? '—') : '—'),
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

  const handleSubmit = async (data: FixedIncomeFormData) => {
    if (selected) {
      const { startsOn: _startsOn, endsOn: _endsOn, ...updateData } = data;
      const payload = {
        ...updateData,
        category: data.category || undefined,
        clientId: data.clientId || undefined,
        projectId: data.projectId || undefined,
      };
      const result = await dispatch(updateFixedIncome({ id: selected.id, data: payload }));
      if (updateFixedIncome.fulfilled.match(result)) {
        dispatch(showNotification({ message: 'Ganho fixo salvo', severity: 'success' }));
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
      clientId: data.clientId || undefined,
      projectId: data.projectId || undefined,
    };
    const result = await dispatch(createFixedIncome(payload));

    if (createFixedIncome.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Ganho fixo salvo', severity: 'success' }));
      setFormOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleRenew = async (data: RenewFixedItemFormData) => {
    if (!selected) return;
    const result = await dispatch(renewFixedIncome({ id: selected.id, data }));
    if (renewFixedIncome.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Renovação criada com sucesso', severity: 'success' }));
      setRenewOpen(false);
      setSelected(null);
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteFixedIncome(selected.id));
    if (deleteFixedIncome.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Ganho fixo excluído', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
    }
  };

  return (
    <>
      <CashFlowSubNav />
      <PageHeader
        title="Ganhos fixos"
        subtitle="Receitas mensais recorrentes vinculadas a clientes ou projetos"
        actionButton={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setSelected(null);
              setFormOpen(true);
            }}
          >
            Novo ganho fixo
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
        <DialogTitle>{selected ? 'Editar ganho fixo' : 'Novo ganho fixo'}</DialogTitle>
        <FixedIncomeForm
          open={formOpen}
          saving={saving}
          clients={clients}
          projects={projects}
          defaultValues={selected ?? undefined}
          onSubmit={handleSubmit}
          onClose={() => setFormOpen(false)}
        />
      </Dialog>
      <Dialog open={renewOpen} onClose={() => setRenewOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Renovar ganho fixo</DialogTitle>
        <RenewFixedItemDialog
          item={selected}
          saving={saving}
          onSubmit={handleRenew}
          onClose={() => setRenewOpen(false)}
        />
      </Dialog>
      <ConfirmDialog
        open={deleteOpen}
        title="Excluir ganho fixo"
        message={`Excluir "${selected?.description}"? Lançamentos pendentes serão cancelados.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
