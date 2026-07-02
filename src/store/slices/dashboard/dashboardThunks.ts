import { createAsyncThunk } from '@reduxjs/toolkit';
import type { DashboardSummaryFilters } from '@app-types/request';
import { DashboardService } from '@services/DashboardService';
import { getErrorMessage } from '@utils/index';

export const fetchDashboardSummary = createAsyncThunk(
  'dashboard/fetchSummary',
  async (filters: DashboardSummaryFilters, { rejectWithValue }) => {
    try {
      return await DashboardService.getSummary(filters);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
