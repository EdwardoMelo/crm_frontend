import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import FilterListIcon from '@mui/icons-material/FilterList';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';
import {
  Badge,
  Button,
  Dialog,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material';
import type { GridColDef, GridSortModel } from '@mui/x-data-grid';
import { CashFlowForm, type CashFlowInvoiceAction } from '@components/forms/CashFlowForm';
import type { CashFlowFormData } from '@components/forms/schemas';
import { MoneyCard } from '@components/cards/MoneyCard';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { RecordDetailDialog } from '@components/dialogs/RecordDetailDialog';
import { CashFlowDetailContent } from '@components/dialogs/details/CashFlowDetailContent';
import { cashFlowActionsColumn, cashFlowNotaFiscalColumn, cashFlowTypeColumn } from '@components/cashflow/cashFlowColumns';
import { CashFlowRegisterPaymentButton } from '@components/cashflow/CashFlowRegisterPaymentButton';
import { CashFlowPeriodMenu } from '@components/cashflow/CashFlowPeriodMenu';
import { CashFlowSubNav } from '@components/cashflow/CashFlowSubNav';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import {
  clearCashFlowListFilters,
  setCashFlowListFilters,
} from '@store/slices/cashflow/cashFlowSlice';
import {
  createCashFlow,
  deleteCashFlow,
  fetchCashFlows,
  updateCashFlow,
} from '@store/slices/cashflow/cashFlowThunks';
import { fetchBudgets } from '@store/slices/budget/budgetThunks';
import { fetchClients } from '@store/slices/client/clientThunks';
import { fetchEmployees } from '@store/slices/employee/employeeThunks';
import { fetchProjects } from '@store/slices/project/projectThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import {
  type CashFlowListFiltersState,
  toCashFlowApiFilters,
} from '@store/slices/cashflow/cashFlowListFilters';
import type { CashFlowResponse } from '@app-types/response';
import type { CashFlowSourceType, CashFlowStatus, CashFlowType } from '@app-types/enums';
import { openRowDetail } from '@utils/dataGrid';
import { formatCashFlowPeriodLabel } from '@utils/cashFlowPeriod';
import { buildAllCategoryFilterOptions, buildCategoryOptions } from '@utils/cashFlowCategories';
import { apiSortToGridModel, gridSortModelToApiFilters } from '@utils/cashFlowServerSort';
import { cashFlowSourceTypeLabels, cashFlowStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate, getErrorMessage } from '@utils/index';
import { CashFlowService } from '@services/CashFlowService';
import { useCashFlowCategoryOptions } from '@hooks/useCashFlowCategoryOptions';
import { useRegisterCashFlowPayment } from '@hooks/useRegisterCashFlowPayment';
import { useCallback, useEffect, useMemo, useState } from 'react';

export function CashFlowPage() {
  const dispatch = useAppDispatch();
  const {
    items,
    summary,
    loading,
    saving,
    listFilters,
  } = useAppSelector((state) => state.cashflow);
  const { items: clients } = useAppSelector((state) => state.client);
  const { items: projects } = useAppSelector((state) => state.project);
  const { items: employees } = useAppSelector((state) => state.employee);
  const { items: budgets } = useAppSelector((state) => state.budget);

  const {
    tipo: tipoFilter,
    status: statusFilter,
    sourceType: sourceFilter,
    categoria: categoriaFilter,
    periodStart,
    periodEnd,
    sortBy,
    sortOrder,
  } = listFilters;

  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<CashFlowResponse | null>(null);
  const [detailItem, setDetailItem] = useState<CashFlowResponse | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const updateListFilters = useCallback(
    (patch: Partial<CashFlowListFiltersState>) => {
      dispatch(setCashFlowListFilters(patch));
    },
    [dispatch],
  );

  const apiFilters = useMemo(() => toCashFlowApiFilters(listFilters), [listFilters]);

  const sortModel = useMemo(
    () => apiSortToGridModel(sortBy, sortOrder),
    [sortBy, sortOrder],
  );

  const handleSortModelChange = useCallback(
    (model: GridSortModel) => {
      const nextSort = gridSortModelToApiFilters(model);
      updateListFilters(nextSort);
    },
    [updateListFilters],
  );

  const periodLabel = useMemo(
    () => formatCashFlowPeriodLabel(periodStart, periodEnd),
    [periodStart, periodEnd],
  );

  const hasAdvancedFilters =
    tipoFilter !== 'ALL' ||
    statusFilter !== 'ALL' ||
    sourceFilter !== 'ALL' ||
    categoriaFilter !== 'ALL';

  const categoryFilterFlowType = tipoFilter !== 'ALL' ? tipoFilter : undefined;
  const { tenantCategories: filterTenantCategories } = useCashFlowCategoryOptions(categoryFilterFlowType);

  const categoryFilterOptions = useMemo(() => {
    if (categoryFilterFlowType) {
      return buildCategoryOptions(categoryFilterFlowType, filterTenantCategories);
    }
    return buildAllCategoryFilterOptions(filterTenantCategories);
  }, [categoryFilterFlowType, filterTenantCategories]);

  const hasPeriodFilter = periodStart !== null || periodEnd !== null;

  const hasActiveFilters = hasAdvancedFilters || hasPeriodFilter;

  const clearAllFilters = () => {
    dispatch(clearCashFlowListFilters());
  };

  const reloadCashFlows = useCallback(() => {
    void dispatch(fetchCashFlows(apiFilters));
  }, [dispatch, apiFilters]);

  const { registerPayment, payingId } = useRegisterCashFlowPayment(() => {
    reloadCashFlows();
  });

  const handleRegisterPayment = useCallback(
    async (row: CashFlowResponse) => {
      const updated = await registerPayment(row.id);
      if (updated && detailItem?.id === row.id) {
        setDetailItem(updated);
      }
    },
    [registerPayment, detailItem?.id],
  );

  useEffect(() => {
    reloadCashFlows();
  }, [reloadCashFlows]);

  useEffect(() => {
    void dispatch(fetchClients());
    void dispatch(fetchProjects());
    void dispatch(fetchEmployees());
    void dispatch(fetchBudgets());
  }, [dispatch]);

  const clientMap = useMemo(() => new Map(clients.map((c) => [c.id, c.nome])), [clients]);
  const projectMap = useMemo(() => new Map(projects.map((p) => [p.id, p.titulo])), [projects]);
  const employeeMap = useMemo(() => new Map(employees.map((e) => [e.id, e.nome])), [employees]);

  const saldoAtual = summary?.saldoAtual ?? 0;
  const saldoPrevisto = summary?.saldoPrevisto ?? 0;

  const columns: GridColDef<CashFlowResponse>[] = [
    { field: 'descricao', headerName: 'Descrição', flex: 1, minWidth: 180 },
    {
      field: 'valor',
      headerName: 'Valor',
      width: 130,
      valueFormatter: (value) => formatCurrency(value as number),
    },
    cashFlowTypeColumn(),
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      sortable: false,
      renderCell: ({ value }) => (
        <StatusChip
          label={cashFlowStatusLabels[value as keyof typeof cashFlowStatusLabels]}
          status={value as string}
        />
      ),
    },
    {
      field: 'sourceType',
      headerName: 'Origem',
      width: 130,
      sortable: false,
      renderCell: ({ value }) => (
        <StatusChip
          label={cashFlowSourceTypeLabels[value as keyof typeof cashFlowSourceTypeLabels]}
        />
      ),
    },
    { field: 'categoria', headerName: 'Categoria', width: 160, sortable: false, valueFormatter: (v) => (v as string | null) ?? '—' },
    {
      field: 'effectiveDate',
      headerName: 'Data',
      width: 120,
      valueGetter: (_value, row) =>
        new Date(row.dataPagamento ?? row.dataCompetencia).getTime(),
      valueFormatter: (_value, row) =>
        formatDate((row.dataPagamento ?? row.dataCompetencia) as string),
    },
    {
      field: 'dataCompetencia',
      headerName: 'Competência',
      width: 120,
      sortable: false,
      valueFormatter: (value) => formatDate(value as string),
    },
    {
      field: 'dataPagamento',
      headerName: 'Pagamento',
      width: 120,
      sortable: false,
      valueFormatter: (value) => (value ? formatDate(value as string) : '—'),
    },
    cashFlowNotaFiscalColumn(),
    cashFlowActionsColumn({
      onPay: (row) => { void handleRegisterPayment(row); },
      onEdit: (row) => { setSelected(row); setFormOpen(true); },
      onDelete: (row) => { setSelected(row); setDeleteOpen(true); },
      payingId,
    }),
  ];

  const handleSubmit = async (data: CashFlowFormData, invoice?: CashFlowInvoiceAction) => {
    const payload = {
      ...data,
      projectId: data.projectId ? Number(data.projectId) : undefined,
      clientId: data.clientId ? Number(data.clientId) : undefined,
      employeeId: data.employeeId ? Number(data.employeeId) : undefined,
      budgetId: data.budgetId ? Number(data.budgetId) : undefined,
      dataPagamento: data.dataPagamento || undefined,
    };
    const result = selected
      ? await dispatch(updateCashFlow({ id: selected.id, data: payload }))
      : await dispatch(createCashFlow(payload));

    if (!createCashFlow.fulfilled.match(result) && !updateCashFlow.fulfilled.match(result)) {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
      return;
    }

    const cashFlowId = selected?.id ?? result.payload.id;

    try {
      if (invoice?.remove) {
        await CashFlowService.deleteNotaFiscal(cashFlowId);
      } else if (invoice?.file) {
        await CashFlowService.uploadNotaFiscal(cashFlowId, invoice.file);
      }
    } catch (error) {
      dispatch(
        showNotification({
          message: getErrorMessage(error),
          severity: 'error',
        }),
      );
      return;
    }

    reloadCashFlows();

    dispatch(showNotification({ message: 'Movimentação salva', severity: 'success' }));
    setFormOpen(false);
    setSelected(null);
  };

  const handleDelete = async () => {
    if (!selected) return;
    const result = await dispatch(deleteCashFlow(selected.id));
    if (deleteCashFlow.fulfilled.match(result)) {
      dispatch(showNotification({ message: 'Movimentação excluída', severity: 'success' }));
      setDeleteOpen(false);
      setSelected(null);
      reloadCashFlows();
    } else {
      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
    }
  };

  return (
    <>
      <CashFlowSubNav />
      <PageHeader
        title="Fluxo de Caixa"
        subtitle="Controle entradas, saídas e saldos do período selecionado"
        actionButton={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => { setSelected(null); setFormOpen(true); }}
          >
            Nova movimentação
          </Button>
        }
      />

      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between', mb: filtersOpen ? 2 : 3 }}
      >
        <CashFlowPeriodMenu
          periodStart={periodStart}
          periodEnd={periodEnd}
          onPeriodChange={(start, end) => {
            updateListFilters({ periodStart: start, periodEnd: end });
          }}
        />
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          {hasActiveFilters && (
            <Button
              size="small"
              color="inherit"
              startIcon={<FilterListOffIcon />}
              onClick={clearAllFilters}
              sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
            >
              Limpar todos os filtros
            </Button>
          )}
          <IconButton
            onClick={() => setFiltersOpen((open) => !open)}
            color={filtersOpen ? 'primary' : 'default'}
            aria-label={filtersOpen ? 'Ocultar filtros' : 'Mostrar filtros'}
            aria-pressed={filtersOpen}
          >
            <Badge color="secondary" variant="dot" invisible={!hasActiveFilters}>
              <FilterListIcon />
            </Badge>
          </IconButton>
        </Stack>
      </Stack>

      {filtersOpen && (
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Tipo</InputLabel>
            <Select
              label="Tipo"
              value={tipoFilter}
              onChange={(e) => {
                const tipo = e.target.value as CashFlowType | 'ALL';
                updateListFilters({
                  tipo,
                  ...(tipo !== tipoFilter ? { categoria: 'ALL' } : {}),
                });
              }}
            >
              <MenuItem value="ALL">Todos</MenuItem>
              <MenuItem value="ENTRADA">Entrada</MenuItem>
              <MenuItem value="SAIDA">Saída</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select
              label="Status"
              value={statusFilter}
              onChange={(e) => updateListFilters({ status: e.target.value as CashFlowStatus | 'ALL' })}
            >
              <MenuItem value="ALL">Todos</MenuItem>
              <MenuItem value="PENDENTE">Pendente</MenuItem>
              <MenuItem value="PAGO">Pago</MenuItem>
              <MenuItem value="CANCELADO">Cancelado</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Origem</InputLabel>
            <Select
              label="Origem"
              value={sourceFilter}
              onChange={(e) =>
                updateListFilters({ sourceType: e.target.value as CashFlowSourceType | 'ALL' })
              }
            >
              <MenuItem value="ALL">Todas</MenuItem>
              <MenuItem value="MANUAL">Manual</MenuItem>
              <MenuItem value="FIXED_EXPENSE">Despesa fixa</MenuItem>
              <MenuItem value="FIXED_INCOME">Ganho fixo</MenuItem>
              <MenuItem value="INSTALLMENT">Parcelamento</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Categoria</InputLabel>
            <Select
              label="Categoria"
              value={categoriaFilter}
              onChange={(e) =>
                updateListFilters({ categoria: e.target.value as string | 'ALL' })
              }
            >
              <MenuItem value="ALL">Todas</MenuItem>
              {categoryFilterOptions.map((category: string) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            label="Período início"
            type="date"
            fullWidth
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
            value={periodStart ?? ''}
            onChange={(e) => updateListFilters({ periodStart: e.target.value || null })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            label="Período fim"
            type="date"
            fullWidth
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
            value={periodEnd ?? ''}
            onChange={(e) => updateListFilters({ periodEnd: e.target.value || null })}
          />
        </Grid>
        {hasActiveFilters && (
          <Grid size={{ xs: 12 }} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              size="small"
              color="inherit"
              startIcon={<FilterListOffIcon />}
              onClick={clearAllFilters}
              sx={{ textTransform: 'none' }}
            >
              Limpar todos os filtros
            </Button>
          </Grid>
        )}
      </Grid>
      )}

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <MoneyCard title={`Saldo atual (pagos) — ${periodLabel}`} value={saldoAtual} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <MoneyCard
            title={`Saldo previsto — ${periodLabel}`}
            value={saldoPrevisto}
            variant="warning"
          />
        </Grid>
      </Grid>

      <VirtualizedTable
        rows={items}
        columns={columns}
        loading={loading}
        sortingMode="server"
        sortModel={sortModel}
        onSortModelChange={handleSortModelChange}
        emptyTitle="Nenhuma movimentação"
        emptyDescription="Registre entradas e saídas para acompanhar seu caixa."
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
        title={detailItem?.descricao ?? ''}
        subtitle={detailItem ? formatCurrency(detailItem.valor) : undefined}
        badge={
          detailItem ? (
            <StatusChip
              label={cashFlowStatusLabels[detailItem.status]}
              status={detailItem.status}
            />
          ) : undefined
        }
        maxWidth="md"
        footer={
          <>
            <Button onClick={() => setDetailOpen(false)}>Fechar</Button>
            {detailItem && (
              <CashFlowRegisterPaymentButton
                cashFlow={detailItem}
                loading={payingId === detailItem.id}
                onRegisterPayment={() => { void handleRegisterPayment(detailItem); }}
              />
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
          <CashFlowDetailContent
            cashFlow={detailItem}
            clientName={detailItem.clientId ? clientMap.get(detailItem.clientId) : undefined}
            projectTitle={detailItem.projectId ? projectMap.get(detailItem.projectId) : undefined}
            employeeName={detailItem.employeeId ? employeeMap.get(detailItem.employeeId) : undefined}
          />
        )}
      </RecordDetailDialog>

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{selected ? 'Editar movimentação' : 'Nova movimentação'}</DialogTitle>
        <CashFlowForm
          key={selected?.id ?? 'new'}
          clients={clients}
          projects={projects}
          employees={employees}
          budgets={budgets}
          defaultValues={selected ?? undefined}
          loading={saving}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
        />
      </Dialog>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir movimentação"
        message={`Deseja excluir "${selected?.descricao}"?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
