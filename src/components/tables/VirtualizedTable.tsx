import { Box } from '@mui/material';
import { DataGrid, type DataGridProps, type GridColDef } from '@mui/x-data-grid';
import { ptBR } from '@mui/x-data-grid/locales';
import { EmptyState } from '@components/common/EmptyState';

interface VirtualizedTableProps<T extends { id: number }> {
  rows: T[];
  columns: GridColDef<T>[];
  loading?: boolean;
  pageSize?: number;
  onRowClick?: DataGridProps<T>['onRowClick'];
  emptyTitle?: string;
  emptyDescription?: string;
  height?: number | string;
}

export function VirtualizedTable<T extends { id: number }>({
  rows,
  columns,
  loading = false,
  pageSize = 25,
  onRowClick,
  emptyTitle,
  emptyDescription,
  height = 520,
}: VirtualizedTableProps<T>) {
  if (!loading && rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <Box sx={{ width: '100%', height }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        disableRowSelectionOnClick
        pageSizeOptions={[10, 25, 50, 100]}
        initialState={{ pagination: { paginationModel: { pageSize } } }}
        onRowClick={onRowClick}
        localeText={ptBR.components.MuiDataGrid.defaultProps.localeText}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          bgcolor: 'background.paper',
          '& .MuiDataGrid-columnHeaders': { bgcolor: 'grey.50' },
          '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': { outline: 'none' },
          '& .MuiDataGrid-cell:has(.row-actions-cell), & .MuiDataGrid-cell:has(.nota-fiscal-cell)': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          },
          '& .MuiDataGrid-cell:has(.row-actions-cell) .MuiDataGrid-cellContent, & .MuiDataGrid-cell:has(.nota-fiscal-cell) .MuiDataGrid-cellContent':
            {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
            },
          '& .row-actions-cell': {
            display: 'flex',
            alignItems: 'center',
            height: '100%',
          },
          ...(onRowClick && {
            '& .MuiDataGrid-row': { cursor: 'pointer' },
            '& .MuiDataGrid-row:hover': { bgcolor: 'grey.50' },
          }),
        }}
      />
    </Box>
  );
}
