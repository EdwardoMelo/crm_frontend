import BusinessIcon from '@mui/icons-material/Business';
import GroupsIcon from '@mui/icons-material/Groups';
import StorefrontIcon from '@mui/icons-material/Storefront';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WorkIcon from '@mui/icons-material/Work';
import {
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemText,
  Skeleton,
  Typography,
} from '@mui/material';
import { PageHeader } from '@components/common/PageHeader';
import { StatCard } from '@components/cards/StatCard';
import { AdminService } from '@services/AdminService';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch } from '@store/hooks';
import type { AdminDashboardSummary } from '@app-types/response';
import { useEffect, useState } from 'react';

export function AdminDashboardPage() {
  const dispatch = useAppDispatch();
  const [summary, setSummary] = useState<AdminDashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    AdminService.getDashboardSummary()
      .then((data) => {
        if (!cancelled) setSummary(data);
      })
      .catch((error: unknown) => {
        dispatch(
          showNotification({
            message: error instanceof Error ? error.message : 'Erro ao carregar dashboard admin',
            severity: 'error',
          }),
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  return (
    <>
      <PageHeader
        title="Dashboard Admin"
        subtitle="Visão geral da plataforma"
      />

      {loading || !summary ? (
        <Grid container spacing={2}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <Skeleton variant="rounded" height={120} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard title="Total de tenants" value={summary.totalTenants} icon={<BusinessIcon />} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard title="Tenants ativos" value={summary.tenantsAtivos} icon={<TrendingUpIcon />} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard title="Total de usuários" value={summary.totalUsuarios} icon={<GroupsIcon />} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard title="Novos tenants (30d)" value={summary.tenantsUltimos30Dias} icon={<StorefrontIcon />} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard title="Novos usuários (30d)" value={summary.usuariosUltimos30Dias} icon={<GroupsIcon />} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard title="Total de clientes" value={summary.totalClientes} icon={<GroupsIcon />} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard title="Total de projetos" value={summary.totalProjetos} icon={<WorkIcon />} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <StatCard
                title="Movimentações"
                value={summary.totalMovimentacoes}
                icon={<TrendingUpIcon />}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Tenants por tipo
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pessoa física: {summary.tenantsPorTipo.PESSOA_FISICA}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Empresa: {summary.tenantsPorTipo.EMPRESA}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Inativos: {summary.tenantsInativos}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Top tenants por clientes
                  </Typography>
                  {summary.topTenantsPorClientes.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                      Nenhum tenant com clientes ainda.
                    </Typography>
                  ) : (
                    <List dense>
                      {summary.topTenantsPorClientes.map((tenant) => (
                        <ListItem key={tenant.id} disablePadding>
                          <ListItemText
                            primary={tenant.nome}
                            secondary={`${tenant.totalClientes} clientes`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </>
  );
}
