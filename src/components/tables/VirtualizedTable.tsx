import { Box } from '@mui/material';
import {
  DataGrid,
  type DataGridProps,
  type GridColDef,
  type GridRowSelectionModel,
  type GridSortDirection,
  type GridSortModel,
} from '@mui/x-data-grid';
import { ptBR } from '@mui/x-data-grid/locales';
import { useMemo } from 'react';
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
  sortingMode?: 'client' | 'server';
  sortModel?: GridSortModel;
  onSortModelChange?: (model: GridSortModel) => void;
  checkboxSelection?: boolean;
  rowSelectionModel?: GridRowSelectionModel;
  onRowSelectionModelChange?: (model: GridRowSelectionModel) => void;
}

const SERVER_SORTING_ORDER: GridSortDirection[] = ['desc', 'asc'];

function withServerSortingOnly<T extends { id: number }>(
  columns: GridColDef<T>[],
): GridColDef<T>[] {
  return columns.map((column) => {
    if (column.sortable === false) {
      return column;
    }

    return {
      ...column,
      sortComparator: () => 0,
    };
  });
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
  sortingMode = 'client',
  sortModel,
  onSortModelChange,
  checkboxSelection = false,
  rowSelectionModel,
  onRowSelectionModelChange,
}: VirtualizedTableProps<T>) {
  const isServerSorting = sortingMode === 'server';

  const gridColumns = useMemo(
    () => (isServerSorting ? withServerSortingOnly(columns) : columns),
    [columns, isServerSorting],
  );

  if (!loading && rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  const handleSortModelChange = (model: GridSortModel) => {
    const nextModel = isServerSorting && model.length > 1 ? [model[0]!] : model;
    onSortModelChange?.(nextModel);
  };

  return (
    <Box sx={{ width: '100%', height }}>
      <DataGrid
        rows={rows}
        columns={gridColumns}
        loading={loading}
        disableRowSelectionOnClick
        checkboxSelection={checkboxSelection}
        rowSelectionModel={rowSelectionModel}
        onRowSelectionModelChange={onRowSelectionModelChange}
        keepNonExistentRowsSelected={checkboxSelection}
        pageSizeOptions={[10, 25, 50, 100]}
        sortingMode={sortingMode}
        sortModel={sortModel}
        onSortModelChange={onSortModelChange ? handleSortModelChange : undefined}
        sortingOrder={isServerSorting ? SERVER_SORTING_ORDER : undefined}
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
