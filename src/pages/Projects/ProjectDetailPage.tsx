import { Card, CardContent, Grid, Skeleton, Typography } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { PageHeader } from '@components/common/PageHeader';
import { StatusChip } from '@components/common/StatusChip';
import { ProjectFilesSection } from '@components/files/ProjectFilesSection';
import {
  cashFlowActionsColumn,
  cashFlowNotaFiscalColumn,
  cashFlowTypeColumn,
} from '@components/cashflow/cashFlowColumns';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { fetchCashFlows } from '@store/slices/cashflow/cashFlowThunks';
import { fetchClients } from '@store/slices/client/clientThunks';
import { fetchProjectById } from '@store/slices/project/projectThunks';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import type { CashFlowResponse } from '@app-types/response';
import { cashFlowStatusLabels, projectStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate } from '@utils/index';
import { useRegisterCashFlowPayment } from '@hooks/useRegisterCashFlowPayment';
import { useCallback, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const projectId = Number(id);
  const dispatch = useAppDispatch();
  const { selected: project, loading: projectLoading } = useAppSelector((state) => state.project);
  const { items: cashFlows, loading: cashFlowLoading } = useAppSelector((state) => state.cashflow);
  const { items: clients } = useAppSelector((state) => state.client);

  useEffect(() => {
    if (projectId) {
      void dispatch(fetchProjectById(projectId));
      void dispatch(fetchCashFlows());
      void dispatch(fetchClients());
    }
  }, [dispatch, projectId]);

  const clientName = useMemo(() => {
    if (!project) return '—';
    return clients.find((c) => c.id === project.clienteId)?.nome ?? '—';
  }, [project, clients]);

  const relatedCashFlows = useMemo(
    () => cashFlows.filter((cf) => cf.projectId === projectId),
    [cashFlows, projectId],
  );

  const reloadCashFlows = useCallback(() => {
    void dispatch(fetchCashFlows());
  }, [dispatch]);

  const { registerPayment, payingId } = useRegisterCashFlowPayment(() => {
    reloadCashFlows();
  });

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
      renderCell: ({ value }) => (
        <StatusChip
          label={cashFlowStatusLabels[value as keyof typeof cashFlowStatusLabels]}
          status={value as string}
        />
      ),
    },
    {
      field: 'dataCompetencia',
      headerName: 'Competência',
      width: 120,
      valueFormatter: (value) => formatDate(value as string),
    },
    {
      field: 'dataPagamento',
      headerName: 'Pagamento',
      width: 120,
      valueFormatter: (value) => (value ? formatDate(value as string) : '—'),
    },
    cashFlowNotaFiscalColumn(),
    cashFlowActionsColumn({
      onPay: (row) => { void registerPayment(row.id); },
      payingId,
    }),
  ];

  if (projectLoading && !project) {
    return <Skeleton variant="rounded" height={400} />;
  }

  if (!project) {
    return <Typography>Projeto não encontrado.</Typography>;
  }

  return (
    <>
      <PageHeader title={project.titulo} subtitle="Detalhes e movimentações financeiras" />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                Informações
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Cliente:</strong> {clientName}
              </Typography>
              <Typography variant="body2">
                <strong>Valor total:</strong> {formatCurrency(project.valorTotal)}
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <strong>Status:</strong>
                <StatusChip
                  label={projectStatusLabels[project.status]}
                  status={project.status}
                />
              </Typography>
              <Typography variant="body2">
                <strong>Início:</strong> {formatDate(project.dataInicio)}
              </Typography>
              <Typography variant="body2">
                <strong>Previsão de término:</strong> {formatDate(project.dataFimPrevista)}
              </Typography>
              {project.descricao && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  <strong>Descrição:</strong> {project.descricao}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <ProjectFilesSection projectId={projectId} />

      <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
        Movimentações financeiras
      </Typography>
      <VirtualizedTable
        rows={relatedCashFlows}
        columns={columns}
        loading={cashFlowLoading}
        emptyTitle="Sem movimentações"
        emptyDescription="Nenhuma movimentação vinculada a este projeto."
        height={400}
      />
    </>
  );
}
