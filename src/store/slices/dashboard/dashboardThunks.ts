import { createAsyncThunk } from '@reduxjs/toolkit';
import { DashboardService } from '@services/DashboardService';
import { getErrorMessage } from '@utils/index';

export const fetchDashboardSummary = createAsyncThunk(
  'dashboard/fetchSummary',
  async (_, { rejectWithValue }) => {
    try {
      return await DashboardService.getSummary();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
