import { createSlice } from '@reduxjs/toolkit';
import type { BudgetResponse } from '@app-types/response';
import {
  convertBudgetToProject,
  createBudget,
  deleteBudget,
  fetchBudgets,
  updateBudget,
} from './budgetThunks';

interface BudgetState {
  items: BudgetResponse[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: BudgetState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
};

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    clearBudgetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBudgets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBudgets.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBudgets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createBudget.pending, (state) => {
        state.saving = true;
      })
      .addCase(createBudget.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createBudget.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(updateBudget.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateBudget.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateBudget.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(deleteBudget.pending, (state) => {
        state.saving = true;
      })
      .addCase(deleteBudget.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((b) => b.id !== action.payload);
      })
      .addCase(deleteBudget.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(convertBudgetToProject.pending, (state) => {
        state.saving = true;
      })
      .addCase(convertBudgetToProject.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((b) => b.id === action.meta.arg);
        if (index !== -1) {
          state.items[index] = { ...state.items[index], status: 'CONVERTIDO' };
        }
        void action.payload;
      })
      .addCase(convertBudgetToProject.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearBudgetError } = budgetSlice.actions;
export default budgetSlice.reducer;
