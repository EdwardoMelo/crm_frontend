import { createAsyncThunk } from '@reduxjs/toolkit';
import { FixedExpenseService } from '@services/FixedExpenseService';
import type {
  CreateFixedExpenseRequest,
  ListSortParams,
  RenewFixedExpenseRequest,
  UpdateFixedExpenseRequest,
} from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchFixedExpenses = createAsyncThunk(
  'fixedExpense/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await FixedExpenseService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createFixedExpense = createAsyncThunk(
  'fixedExpense/create',
  async (payload: CreateFixedExpenseRequest, { rejectWithValue }) => {
    try {
      return await FixedExpenseService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateFixedExpense = createAsyncThunk(
  'fixedExpense/update',
  async ({ id, data }: { id: number; data: UpdateFixedExpenseRequest }, { rejectWithValue }) => {
    try {
      return await FixedExpenseService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const renewFixedExpense = createAsyncThunk(
  'fixedExpense/renew',
  async ({ id, data }: { id: number; data: RenewFixedExpenseRequest }, { rejectWithValue }) => {
    try {
      return await FixedExpenseService.renew(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteFixedExpense = createAsyncThunk(
  'fixedExpense/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await FixedExpenseService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
