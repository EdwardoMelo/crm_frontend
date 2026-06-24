import type { GridSortModel } from '@mui/x-data-grid';
import type { SortOrder } from '@app-types/enums';

export interface EntityServerSortConfig<TSortBy extends string> {
  defaultSortBy: TSortBy;
  defaultSortOrder: SortOrder;
  gridToApi: Record<string, TSortBy>;
}

export function createEntityServerSort<TSortBy extends string>(
  config: EntityServerSortConfig<TSortBy>,
) {
  const apiToGrid = Object.fromEntries(
    Object.entries(config.gridToApi).map(([gridField, apiField]) => [apiField, gridField]),
  ) as Record<TSortBy, string>;

  return {
    defaultSortBy: config.defaultSortBy,
    defaultSortOrder: config.defaultSortOrder,
    gridSortModelToApi(
      model: GridSortModel,
    ): { sortBy: TSortBy; sortOrder: SortOrder } {
      if (model.length === 0) {
        return {
          sortBy: config.defaultSortBy,
          sortOrder: config.defaultSortOrder,
        };
      }

      const { field, sort } = model[0];
      const sortBy = config.gridToApi[field];

      if (!sortBy || !sort) {
        return {
          sortBy: config.defaultSortBy,
          sortOrder: config.defaultSortOrder,
        };
      }

      return { sortBy, sortOrder: sort };
    },
    apiSortToGridModel(sortBy: TSortBy, sortOrder: SortOrder): GridSortModel {
      const field = apiToGrid[sortBy] ?? apiToGrid[config.defaultSortBy];
      return [{ field, sort: sortOrder }];
    },
  };
}
