import { createAsyncThunk } from '@reduxjs/toolkit';
import { InstallmentPlanService } from '@services/InstallmentPlanService';
import type { CreateInstallmentPlanRequest, ListSortParams } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchInstallmentPlans = createAsyncThunk(
  'installment/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await InstallmentPlanService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createInstallmentPlan = createAsyncThunk(
  'installment/create',
  async (payload: CreateInstallmentPlanRequest, { rejectWithValue }) => {
    try {
      return await InstallmentPlanService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const cancelInstallmentPlan = createAsyncThunk(
  'installment/cancel',
  async (id: number, { rejectWithValue }) => {
    try {
      return await InstallmentPlanService.cancel(id);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
