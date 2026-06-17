import { createSlice } from '@reduxjs/toolkit';
import type { CashFlowResponse } from '@app-types/response';
import { createCashFlow, deleteCashFlow, fetchCashFlows, updateCashFlow } from './cashFlowThunks';

interface CashFlowState {
  items: CashFlowResponse[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: CashFlowState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
};

const cashFlowSlice = createSlice({
  name: 'cashflow',
  initialState,
  reducers: {
    clearCashFlowError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCashFlows.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCashFlows.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCashFlows.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createCashFlow.pending, (state) => {
        state.saving = true;
      })
      .addCase(createCashFlow.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createCashFlow.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(updateCashFlow.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateCashFlow.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateCashFlow.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(deleteCashFlow.pending, (state) => {
        state.saving = true;
      })
      .addCase(deleteCashFlow.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((c) => c.id !== action.payload);
      })
      .addCase(deleteCashFlow.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCashFlowError } = cashFlowSlice.actions;
export default cashFlowSlice.reducer;
