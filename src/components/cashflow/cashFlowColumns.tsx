import type { GridColDef } from '@mui/x-data-grid';
import PaidIcon from '@mui/icons-material/Paid';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { IconButton, Stack } from '@mui/material';
import { CashFlowNotaFiscalCell } from '@components/cashflow/CashFlowNotaFiscalCell';
import { CashFlowTypeChip } from '@components/cashflow/CashFlowTypeChip';
import type { CashFlowType } from '@app-types/enums';
import type { CashFlowResponse } from '@app-types/response';
import { stopRowClick } from '@utils/dataGrid';

export interface CashFlowActionsColumnOptions {
  onPay?: (row: CashFlowResponse) => void;
  onEdit?: (row: CashFlowResponse) => void;
  onDelete?: (row: CashFlowResponse) => void;
  payingId?: number | null;
}

export function cashFlowActionsColumn(
  options: CashFlowActionsColumnOptions,
): GridColDef<CashFlowResponse> {
  const { onPay, onEdit, onDelete, payingId } = options;
  const actionCount = [onPay, onEdit, onDelete].filter(Boolean).length;
  const width = actionCount > 0 ? actionCount * 36 + 12 : 80;

  return {
    field: 'actions',
    headerName: 'Ações',
    width,
    sortable: false,
    filterable: false,
    renderCell: ({ row }) => (
      <Stack direction="row" spacing={0.5} className="row-actions-cell">
        {onPay && row.status === 'PENDENTE' && (
          <IconButton
            size="small"
            color="success"
            title="Registrar pagamento"
            disabled={payingId === row.id}
            onClick={stopRowClick(() => onPay(row))}
          >
            <PaidIcon fontSize="small" />
          </IconButton>
        )}
        {onEdit && (
          <IconButton
            size="small"
            title="Editar"
            onClick={stopRowClick(() => onEdit(row))}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        )}
        {onDelete && (
          <IconButton
            size="small"
            color="error"
            title="Excluir"
            onClick={stopRowClick(() => onDelete(row))}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        )}
      </Stack>
    ),
  };
}

export function cashFlowTypeColumn<T extends object>(
  field: keyof T & string = 'tipo' as keyof T & string,
): GridColDef<T> {
  return {
    field,
    headerName: 'Tipo',
    width: 110,
    sortable: false,
    renderCell: ({ value }) => <CashFlowTypeChip type={value as CashFlowType} />,
  };
}

export function cashFlowNotaFiscalColumn(): GridColDef<CashFlowResponse> {
  return {
    field: 'notaFiscal',
    headerName: 'NF',
    width: 64,
    sortable: false,
    filterable: false,
    align: 'center',
    headerAlign: 'center',
    renderCell: ({ row }) => <CashFlowNotaFiscalCell notaFiscal={row.notaFiscal} />,
  };
}
