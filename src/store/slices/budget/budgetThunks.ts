import { createAsyncThunk } from '@reduxjs/toolkit';
import { BudgetService } from '@services/BudgetService';
import type { CreateBudgetRequest, ListSortParams, UpdateBudgetRequest } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchBudgets = createAsyncThunk(
  'budget/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await BudgetService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createBudget = createAsyncThunk(
  'budget/create',
  async (payload: CreateBudgetRequest, { rejectWithValue }) => {
    try {
      return await BudgetService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateBudget = createAsyncThunk(
  'budget/update',
  async ({ id, data }: { id: number; data: UpdateBudgetRequest }, { rejectWithValue }) => {
    try {
      return await BudgetService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteBudget = createAsyncThunk(
  'budget/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await BudgetService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const convertBudgetToProject = createAsyncThunk(
  'budget/convert',
  async (id: number, { rejectWithValue }) => {
    try {
      return await BudgetService.convertToProject(id);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
