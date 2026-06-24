import { createAsyncThunk } from '@reduxjs/toolkit';
import { CashFlowService } from '@services/CashFlowService';
import type { CashFlowListFilters, CreateCashFlowRequest, UpdateCashFlowRequest } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchCashFlows = createAsyncThunk(
  'cashflow/fetchAll',
  async (filters: CashFlowListFilters | undefined, { rejectWithValue }) => {
    try {
      return await CashFlowService.getAll(filters);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createCashFlow = createAsyncThunk(
  'cashflow/create',
  async (payload: CreateCashFlowRequest, { rejectWithValue }) => {
    try {
      return await CashFlowService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateCashFlow = createAsyncThunk(
  'cashflow/update',
  async ({ id, data }: { id: number; data: UpdateCashFlowRequest }, { rejectWithValue }) => {
    try {
      return await CashFlowService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteCashFlow = createAsyncThunk(
  'cashflow/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await CashFlowService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
