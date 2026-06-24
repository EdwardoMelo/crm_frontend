import { createSlice } from '@reduxjs/toolkit';
import type { FixedIncomeResponse } from '@app-types/response';
import {
  createFixedIncome,
  deleteFixedIncome,
  fetchFixedIncomes,
  renewFixedIncome,
  updateFixedIncome,
} from './fixedIncomeThunks';

interface FixedIncomeState {
  items: FixedIncomeResponse[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: FixedIncomeState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
};

const fixedIncomeSlice = createSlice({
  name: 'fixedIncome',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFixedIncomes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFixedIncomes.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFixedIncomes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createFixedIncome.pending, (state) => {
        state.saving = true;
      })
      .addCase(createFixedIncome.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createFixedIncome.rejected, (state) => {
        state.saving = false;
      })
      .addCase(updateFixedIncome.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateFixedIncome.fulfilled, (state, action) => {
        state.saving = false;
        const idx = state.items.findIndex((i) => i.id === action.payload.id);
        if (idx >= 0) state.items[idx] = action.payload;
      })
      .addCase(updateFixedIncome.rejected, (state) => {
        state.saving = false;
      })
      .addCase(renewFixedIncome.pending, (state) => {
        state.saving = true;
      })
      .addCase(renewFixedIncome.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(renewFixedIncome.rejected, (state) => {
        state.saving = false;
      })
      .addCase(deleteFixedIncome.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
      });
  },
});

export default fixedIncomeSlice.reducer;
