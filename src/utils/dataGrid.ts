import type { GridRowParams, GridValidRowModel, MuiEvent } from '@mui/x-data-grid';
import type { MouseEvent as ReactMouseEvent } from 'react';

export function isDataGridActionClick(event: MuiEvent<ReactMouseEvent>): boolean {
  const target = event.target as HTMLElement;
  return Boolean(
    target.closest('.row-actions-cell') ||
      target.closest('.nota-fiscal-cell') ||
      target.closest('button'),
  );
}

export function openRowDetail<T extends GridValidRowModel>(
  params: GridRowParams<T>,
  event: MuiEvent<ReactMouseEvent>,
  onOpen: (row: T) => void,
): void {
  if (isDataGridActionClick(event)) return;
  onOpen(params.row);
}

export function stopRowClick(handler: () => void) {
  return (event: ReactMouseEvent) => {
    event.stopPropagation();
    handler();
  };
}
