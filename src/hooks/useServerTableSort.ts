import { useCallback, useMemo, useState } from 'react';
import type { GridSortModel } from '@mui/x-data-grid';
import type { SortOrder } from '@app-types/enums';
import { createEntityServerSort } from '@utils/serverSort';

export function useServerTableSort<TSortBy extends string>(
  helpers: ReturnType<typeof createEntityServerSort<TSortBy>>,
) {
  const [sortBy, setSortBy] = useState<TSortBy>(helpers.defaultSortBy);
  const [sortOrder, setSortOrder] = useState<SortOrder>(helpers.defaultSortOrder);

  const sortModel = useMemo(
    () => helpers.apiSortToGridModel(sortBy, sortOrder),
    [helpers, sortBy, sortOrder],
  );

  const sortParams = useMemo(() => ({ sortBy, sortOrder }), [sortBy, sortOrder]);

  const handleSortModelChange = useCallback(
    (model: GridSortModel) => {
      const next = helpers.gridSortModelToApi(model);
      setSortBy(next.sortBy);
      setSortOrder(next.sortOrder);
    },
    [helpers],
  );

  return {
    sortBy,
    sortOrder,
    sortModel,
    sortParams,
    handleSortModelChange,
  };
}
