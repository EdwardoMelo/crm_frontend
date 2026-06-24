import { createSlice } from '@reduxjs/toolkit';
import type { FixedExpenseResponse } from '@app-types/response';
import {
  createFixedExpense,
  deleteFixedExpense,
  fetchFixedExpenses,
  renewFixedExpense,
  updateFixedExpense,
} from './fixedExpenseThunks';

interface FixedExpenseState {
  items: FixedExpenseResponse[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: FixedExpenseState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
};

const fixedExpenseSlice = createSlice({
  name: 'fixedExpense',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFixedExpenses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFixedExpenses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFixedExpenses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createFixedExpense.pending, (state) => {
        state.saving = true;
      })
      .addCase(createFixedExpense.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createFixedExpense.rejected, (state) => {
        state.saving = false;
      })
      .addCase(updateFixedExpense.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateFixedExpense.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.items.findIndex((i) => i.id === action.payload.id);
        if (idx >= 0) state.items[idx] = action.payload;
      })
      .addCase(updateFixedExpense.rejected, (state) => {
        state.saving = false;
      })
      .addCase(renewFixedExpense.pending, (state) => {
        state.saving = true;
      })
      .addCase(renewFixedExpense.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(renewFixedExpense.rejected, (state) => {
        state.saving = false;
      })
      .addCase(deleteFixedExpense.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
      });
  },
});

export default fixedExpenseSlice.reducer;
