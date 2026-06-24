import GroupsIcon from '@mui/icons-material/Groups';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WorkIcon from '@mui/icons-material/Work';
import { Card, CardContent, Grid, Skeleton, Typography } from '@mui/material';
import { AccountsChart, DashboardCharts } from '@components/charts/DashboardCharts';
import { MoneyCard } from '@components/cards/MoneyCard';
import { PageHeader } from '@components/common/PageHeader';
import { StatCard } from '@components/cards/StatCard';
import { fetchDashboardSummary } from '@store/slices/dashboard/dashboardThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { formatCurrency } from '@utils/index';
import { dashboardCardTooltips } from '@utils/dashboardCardTooltips';
import { useEffect } from 'react';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { summary, loading, error } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    void dispatch(fetchDashboardSummary());
  }, [dispatch]);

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
                title="Receita do mês"
                value={summary.receitaMes}
                variant="success"
                tooltip={dashboardCardTooltips.receitaMes}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <MoneyCard
                title="Despesas do mês"
                value={summary.despesaMes}
                variant="error"
                tooltip={dashboardCardTooltips.despesaMes}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <MoneyCard
                title="Lucro do mês"
                value={summary.lucroMes}
                tooltip={dashboardCardTooltips.lucroMes}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title="Contas a receber do mês"
                value={formatCurrency(summary.contasReceber)}
                icon={<TrendingUpIcon />}
                tooltip={dashboardCardTooltips.contasReceber}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title="Contas a pagar do mês"
                value={formatCurrency(summary.contasPagar)}
                icon={<TrendingDownIcon />}
                tooltip={dashboardCardTooltips.contasPagar}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title="Clientes ativos"
                value={summary.clientesAtivos}
                icon={<GroupsIcon />}
                tooltip={dashboardCardTooltips.clientesAtivos}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title="Projetos ativos"
                value={summary.projetosAtivos}
                icon={<WorkIcon />}
                tooltip={dashboardCardTooltips.projetosAtivos}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Resumo mensal
                  </Typography>
                  <DashboardCharts summary={summary} />
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, lg: 5 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Contas pendentes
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
