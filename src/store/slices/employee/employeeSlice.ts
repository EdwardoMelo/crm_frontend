import { createSlice } from '@reduxjs/toolkit';
import type { EmployeeResponse } from '@app-types/response';
import { createEmployee, deleteEmployee, fetchEmployees, updateEmployee } from './employeeThunks';

interface EmployeeState {
  items: EmployeeResponse[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
};

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    clearEmployeeError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createEmployee.pending, (state) => {
        state.saving = true;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(updateEmployee.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(deleteEmployee.pending, (state) => {
        state.saving = true;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((e) => e.id !== action.payload);
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearEmployeeError } = employeeSlice.actions;
export default employeeSlice.reducer;
