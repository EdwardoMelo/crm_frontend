import { createSlice } from '@reduxjs/toolkit';
import type { LeadResponse } from '@app-types/response';
import {
  convertLeadToClient,
  createLead,
  deleteLead,
  fetchLeads,
  updateLead,
} from './leadThunks';

interface LeadState {
  items: LeadResponse[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: LeadState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
};

const leadSlice = createSlice({
  name: 'lead',
  initialState,
  reducers: {
    clearLeadError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createLead.pending, (state) => {
        state.saving = true;
      })
      .addCase(createLead.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createLead.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(updateLead.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateLead.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((l) => l.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateLead.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(deleteLead.pending, (state) => {
        state.saving = true;
      })
      .addCase(deleteLead.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((l) => l.id !== action.payload);
      })
      .addCase(deleteLead.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(convertLeadToClient.pending, (state) => {
        state.saving = true;
      })
      .addCase(convertLeadToClient.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((l) => l.id === action.meta.arg.id);
        if (index !== -1) {
          state.items[index] = {
            ...state.items[index],
            status: 'CONVERTIDO',
            convertedClientId: action.payload.id,
          };
        }
      })
      .addCase(convertLeadToClient.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearLeadError } = leadSlice.actions;
export default leadSlice.reducer;
