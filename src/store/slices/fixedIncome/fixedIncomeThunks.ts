import { createAsyncThunk } from '@reduxjs/toolkit';
import { FixedIncomeService } from '@services/FixedIncomeService';
import type {
  CreateFixedIncomeRequest,
  ListSortParams,
  RenewFixedIncomeRequest,
  UpdateFixedIncomeRequest,
} from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchFixedIncomes = createAsyncThunk(
  'fixedIncome/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await FixedIncomeService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createFixedIncome = createAsyncThunk(
  'fixedIncome/create',
  async (payload: CreateFixedIncomeRequest, { rejectWithValue }) => {
    try {
      return await FixedIncomeService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateFixedIncome = createAsyncThunk(
  'fixedIncome/update',
  async ({ id, data }: { id: number; data: UpdateFixedIncomeRequest }, { rejectWithValue }) => {
    try {
      return await FixedIncomeService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const renewFixedIncome = createAsyncThunk(
  'fixedIncome/renew',
  async ({ id, data }: { id: number; data: RenewFixedIncomeRequest }, { rejectWithValue }) => {
    try {
      return await FixedIncomeService.renew(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteFixedIncome = createAsyncThunk(
  'fixedIncome/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await FixedIncomeService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
