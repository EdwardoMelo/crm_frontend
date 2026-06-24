import LoginIcon from '@mui/icons-material/Login';
import {
  Card,
  CardContent,
  Chip,
  IconButton,
  Skeleton,
  Tooltip,
} from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { PageHeader } from '@components/common/PageHeader';
import { VirtualizedTable } from '@components/tables/VirtualizedTable';
import { AdminService } from '@services/AdminService';
import { startImpersonation } from '@store/slices/impersonation/impersonationSlice';
import { showNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch } from '@store/hooks';
import type { AdminTenantRow } from '@app-types/response';
import { formatDate } from '@utils/index';
import { adminTenantServerSort } from '@config/entityServerSort';
import { useServerTableSort } from '@hooks/useServerTableSort';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const tipoLabel: Record<AdminTenantRow['tipo'], string> = {
  PESSOA_FISICA: 'Pessoa física',
  EMPRESA: 'Empresa',
};

export function AdminTenantsPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [items, setItems] = useState<AdminTenantRow[]>([]);
  const [loading, setLoading] = useState(true);
  const { sortModel, sortParams, handleSortModelChange } = useServerTableSort(adminTenantServerSort);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    AdminService.getTenants(sortParams)
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((error: unknown) => {
        dispatch(
          showNotification({
            message: error instanceof Error ? error.message : 'Erro ao carregar tenants',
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
  }, [dispatch, sortParams]);

  const handleEnter = (tenant: AdminTenantRow) => {
    dispatch(startImpersonation({ tenantId: tenant.id, tenantNome: tenant.nome }));
    navigate('/dashboard');
  };

  const columns: GridColDef<AdminTenantRow>[] = [
    { field: 'nome', headerName: 'Nome', flex: 1, minWidth: 160 },
    { field: 'slug', headerName: 'Slug', width: 150 },
    {
      field: 'tipo',
      headerName: 'Tipo',
      width: 130,
      valueFormatter: (value) => tipoLabel[value as AdminTenantRow['tipo']] ?? value,
    },
    {
      field: 'ativo',
      headerName: 'Status',
      width: 110,
      renderCell: ({ value }) => (
        <Chip
          size="small"
          label={value ? 'Ativo' : 'Inativo'}
          color={value ? 'success' : 'default'}
          variant="outlined"
        />
      ),
    },
    { field: 'totalUsuarios', headerName: 'Usuários', width: 100, type: 'number' },
    { field: 'totalClientes', headerName: 'Clientes', width: 100, type: 'number' },
    {
      field: 'createdAt',
      headerName: 'Cadastro',
      width: 120,
      valueFormatter: (value) => formatDate(String(value)),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 90,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Tooltip title={row.ativo ? 'Entrar como este tenant' : 'Tenant inativo'}>
          <span>
            <IconButton
              size="small"
              color="primary"
              disabled={!row.ativo}
              onClick={() => handleEnter(row)}
            >
              <LoginIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Tenants"
        subtitle="Gerencie os tenants cadastrados na plataforma"
      />

      {loading ? (
        <Skeleton variant="rounded" height={420} />
      ) : (
        <Card>
          <CardContent sx={{ p: 0 }}>
            <VirtualizedTable
              rows={items}
              columns={columns}
              sortingMode="server"
              sortModel={sortModel}
              onSortModelChange={handleSortModelChange}
            />
          </CardContent>
        </Card>
      )}
    </>
  );
}
