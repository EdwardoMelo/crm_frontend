import { createSlice } from '@reduxjs/toolkit';
import type { ClientResponse } from '@app-types/response';
import {
  createClient,
  deleteClient,
  fetchClientById,
  fetchClients,
  updateClient,
} from './clientThunks';

interface ClientState {
  items: ClientResponse[];
  selected: ClientResponse | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: ClientState = {
  items: [],
  selected: null,
  loading: false,
  saving: false,
  error: null,
};

const clientSlice = createSlice({
  name: 'client',
  initialState,
  reducers: {
    clearSelectedClient: (state) => {
      state.selected = null;
    },
    clearClientError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchClientById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchClientById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchClientById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createClient.pending, (state) => {
        state.saving = true;
      })
      .addCase(createClient.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createClient.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(updateClient.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateClient.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
        state.selected = action.payload;
      })
      .addCase(updateClient.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(deleteClient.pending, (state) => {
        state.saving = true;
      })
      .addCase(deleteClient.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((c) => c.id !== action.payload);
      })
      .addCase(deleteClient.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSelectedClient, clearClientError } = clientSlice.actions;
export default clientSlice.reducer;
