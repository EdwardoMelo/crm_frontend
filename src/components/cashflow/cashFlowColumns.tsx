import type { GridColDef } from '@mui/x-data-grid';
import { CashFlowNotaFiscalCell } from '@components/cashflow/CashFlowNotaFiscalCell';
import type { CashFlowResponse } from '@app-types/response';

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
