import { createAsyncThunk } from '@reduxjs/toolkit';
import { ClientService } from '@services/ClientService';
import type { CreateClientRequest, ListSortParams, UpdateClientRequest } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchClients = createAsyncThunk(
  'client/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await ClientService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchClientById = createAsyncThunk(
  'client/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      return await ClientService.getById(id);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createClient = createAsyncThunk(
  'client/create',
  async (payload: CreateClientRequest, { rejectWithValue }) => {
    try {
      return await ClientService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateClient = createAsyncThunk(
  'client/update',
  async ({ id, data }: { id: number; data: UpdateClientRequest }, { rejectWithValue }) => {
    try {
      return await ClientService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteClient = createAsyncThunk(
  'client/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await ClientService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
