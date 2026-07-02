import FilterListOffIcon from '@mui/icons-material/FilterListOff';
import { Button, Card, CardContent, Grid, Skeleton, Stack, Typography } from '@mui/material';
import { AccountsChart, DashboardCharts } from '@components/charts/DashboardCharts';
import { DashboardYearlyTrendChart } from '@components/charts/DashboardYearlyTrendChart';
import { MoneyCard } from '@components/cards/MoneyCard';
import { PageHeader } from '@components/common/PageHeader';
import { PeriodMenu } from '@components/common/PeriodMenu';
import { StatCard } from '@components/cards/StatCard';
import GroupsIcon from '@mui/icons-material/Groups';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WorkIcon from '@mui/icons-material/Work';
import {
  clearDashboardPeriodFilters,
  setDashboardPeriodFilters,
} from '@store/slices/dashboard/dashboardSlice';
import { fetchDashboardSummary } from '@store/slices/dashboard/dashboardThunks';
import { toDashboardApiFilters } from '@store/slices/dashboard/dashboardPeriodFilters';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { formatCurrency } from '@utils/index';
import {
  getDashboardCardTooltips,
  getDashboardPeriodLabels,
} from '@utils/dashboardPeriodLabels';
import { useCallback, useEffect, useMemo } from 'react';
import { isFullYearDateRange } from '@utils/cashFlowPeriod';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { summary, loading, error, periodFilters } = useAppSelector((state) => state.dashboard);
  const { periodStart, periodEnd } = periodFilters;

  const apiFilters = useMemo(() => toDashboardApiFilters(periodFilters), [periodFilters]);

  const periodLabels = useMemo(
    () => getDashboardPeriodLabels(periodStart, periodEnd),
    [periodStart, periodEnd],
  );

  const tooltips = useMemo(
    () => getDashboardCardTooltips(periodStart, periodEnd),
    [periodStart, periodEnd],
  );

  const hasPeriodFilter = periodStart !== null || periodEnd !== null;
  const isFullYear =
    periodStart !== null &&
    periodEnd !== null &&
    isFullYearDateRange(periodStart, periodEnd);

  const updatePeriodFilters = useCallback(
    (patch: Partial<typeof periodFilters>) => {
      dispatch(setDashboardPeriodFilters(patch));
    },
    [dispatch],
  );

  const clearPeriodFilter = useCallback(() => {
    dispatch(clearDashboardPeriodFilters());
  }, [dispatch]);

  useEffect(() => {
    void dispatch(fetchDashboardSummary(apiFilters));
  }, [dispatch, apiFilters]);

  useEffect(() => {
    if (error) {
      dispatch(showNotification({ message: error, severity: 'error' }));
    }
  }, [error, dispatch]);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Visão geral financeira do seu negócio"
      />

      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 3 }}
      >
        <PeriodMenu
          labelPrefix="Resumo de"
          periodStart={periodStart}
          periodEnd={periodEnd}
          onPeriodChange={(start, end) => {
            updatePeriodFilters({ periodStart: start, periodEnd: end });
          }}
        />
        {hasPeriodFilter && (
          <Button
            size="small"
            color="inherit"
            startIcon={<FilterListOffIcon />}
            onClick={clearPeriodFilter}
            sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
          >
            Ver todos os períodos
          </Button>
        )}
      </Stack>

      {loading || !summary ? (
        <Grid container spacing={2}>
          {Array.from({ length: 7 }).map((_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <Skeleton variant="rounded" height={120} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <MoneyCard
                title={periodLabels.receita}
                value={summary.receitaMes}
                variant="success"
                tooltip={tooltips.receitaMes}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <MoneyCard
                title={periodLabels.despesa}
                value={summary.despesaMes}
                variant="error"
                tooltip={tooltips.despesaMes}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <MoneyCard
                title={periodLabels.lucro}
                value={summary.lucroMes}
                tooltip={tooltips.lucroMes}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title={periodLabels.contasReceber}
                value={formatCurrency(summary.contasReceber)}
                icon={<TrendingUpIcon />}
                tooltip={tooltips.contasReceber}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title={periodLabels.contasPagar}
                value={formatCurrency(summary.contasPagar)}
                icon={<TrendingDownIcon />}
                tooltip={tooltips.contasPagar}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title="Clientes ativos"
                value={summary.clientesAtivos}
                icon={<GroupsIcon />}
                tooltip={tooltips.clientesAtivos}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title="Projetos ativos"
                value={summary.projetosAtivos}
                icon={<WorkIcon />}
                tooltip={tooltips.projetosAtivos}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {periodLabels.resumoChart}
                  </Typography>
                  {isFullYear && summary.monthlyBreakdown ? (
                    <DashboardYearlyTrendChart data={summary.monthlyBreakdown} />
                  ) : (
                    <DashboardCharts summary={summary} />
                  )}
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, lg: 5 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {periodLabels.contasPendentesChart}
                  </Typography>
                  <AccountsChart summary={summary} />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </>
  );
}
