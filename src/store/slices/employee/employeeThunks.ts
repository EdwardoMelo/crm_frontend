import { createAsyncThunk } from '@reduxjs/toolkit';
import { EmployeeService } from '@services/EmployeeService';
import type { CreateEmployeeRequest, ListSortParams, UpdateEmployeeRequest } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchEmployees = createAsyncThunk(
  'employee/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await EmployeeService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createEmployee = createAsyncThunk(
  'employee/create',
  async (payload: CreateEmployeeRequest, { rejectWithValue }) => {
    try {
      return await EmployeeService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateEmployee = createAsyncThunk(
  'employee/update',
  async ({ id, data }: { id: number; data: UpdateEmployeeRequest }, { rejectWithValue }) => {
    try {
      return await EmployeeService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteEmployee = createAsyncThunk(
  'employee/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await EmployeeService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
