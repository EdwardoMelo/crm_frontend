import { createAsyncThunk } from '@reduxjs/toolkit';
import { InstallmentPlanService } from '@services/InstallmentPlanService';
import type { CreateInstallmentPlanRequest } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchInstallmentPlans = createAsyncThunk(
  'installment/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await InstallmentPlanService.getAll();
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
