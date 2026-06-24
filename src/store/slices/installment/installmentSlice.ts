import { createSlice } from '@reduxjs/toolkit';
import type { InstallmentPlanResponse } from '@app-types/response';
import {
  cancelInstallmentPlan,
  createInstallmentPlan,
  fetchInstallmentPlans,
} from './installmentThunks';

interface InstallmentState {
  items: InstallmentPlanResponse[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: InstallmentState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
};

const installmentSlice = createSlice({
  name: 'installment',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInstallmentPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInstallmentPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchInstallmentPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createInstallmentPlan.pending, (state) => {
        state.saving = true;
      })
      .addCase(createInstallmentPlan.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createInstallmentPlan.rejected, (state) => {
        state.saving = false;
      })
      .addCase(cancelInstallmentPlan.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.id === action.payload.id);
        if (idx >= 0) state.items[idx] = action.payload;
      });
  },
});

export default installmentSlice.reducer;
