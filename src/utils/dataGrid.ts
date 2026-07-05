import type {
  GridRowParams,
  GridRowSelectionModel,
  GridValidRowModel,
  MuiEvent,
} from '@mui/x-data-grid';
import type { MouseEvent as ReactMouseEvent } from 'react';

export const EMPTY_ROW_SELECTION: GridRowSelectionModel = {
  type: 'include',
  ids: new Set(),
};

/**
 * Resolve os ids realmente selecionados a partir do modelo do DataGrid (v9),
 * que pode ser do tipo 'include' (ids marcados) ou 'exclude' (todos menos ids).
 */
export function resolveSelectedIds(
  model: GridRowSelectionModel | undefined,
  allIds: number[],
): number[] {
  if (!model) return [];
  const ids = model.ids;
  if (model.type === 'exclude') {
    return allIds.filter((id) => !ids.has(id));
  }
  return allIds.filter((id) => ids.has(id));
}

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
