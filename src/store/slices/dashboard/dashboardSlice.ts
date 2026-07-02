import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DashboardSummaryResponse } from '@app-types/response';
import { logout } from '../auth/authThunks';
import { fetchDashboardSummary } from './dashboardThunks';
import {
  type DashboardPeriodFiltersState,
  getClearedDashboardPeriodFilters,
  getDefaultDashboardPeriodFilters,
} from './dashboardPeriodFilters';
import {
  clearDashboardPeriodFiltersStorage,
  readDashboardPeriodFiltersFromStorage,
  writeDashboardPeriodFiltersToStorage,
} from './dashboardPeriodFiltersStorage';

interface DashboardState {
  summary: DashboardSummaryResponse | null;
  periodFilters: DashboardPeriodFiltersState;
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  summary: null,
  periodFilters: readDashboardPeriodFiltersFromStorage() ?? getDefaultDashboardPeriodFilters(),
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDashboardPeriodFilters: (state, action: PayloadAction<Partial<DashboardPeriodFiltersState>>) => {
      state.periodFilters = { ...state.periodFilters, ...action.payload };
      writeDashboardPeriodFiltersToStorage(state.periodFilters);
    },
    clearDashboardPeriodFilters: (state) => {
      state.periodFilters = getClearedDashboardPeriodFilters();
      writeDashboardPeriodFiltersToStorage(state.periodFilters);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })
      .addCase(fetchDashboardSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(logout.fulfilled, (state) => {
        state.periodFilters = getDefaultDashboardPeriodFilters();
        clearDashboardPeriodFiltersStorage();
      });
  },
});

export const { setDashboardPeriodFilters, clearDashboardPeriodFilters } = dashboardSlice.actions;
export default dashboardSlice.reducer;
