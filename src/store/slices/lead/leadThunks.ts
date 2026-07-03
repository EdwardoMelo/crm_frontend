import { createAsyncThunk } from '@reduxjs/toolkit';
import { LeadService } from '@services/LeadService';
import type {
  ConvertLeadRequest,
  CreateLeadRequest,
  ListSortParams,
  UpdateLeadRequest,
} from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchLeads = createAsyncThunk(
  'lead/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await LeadService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createLead = createAsyncThunk(
  'lead/create',
  async (payload: CreateLeadRequest, { rejectWithValue }) => {
    try {
      return await LeadService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateLead = createAsyncThunk(
  'lead/update',
  async ({ id, data }: { id: number; data: UpdateLeadRequest }, { rejectWithValue }) => {
    try {
      return await LeadService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteLead = createAsyncThunk(
  'lead/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await LeadService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const convertLeadToClient = createAsyncThunk(
  'lead/convert',
  async ({ id, data }: { id: number; data: ConvertLeadRequest }, { rejectWithValue }) => {
    try {
      return await LeadService.convertToClient(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
