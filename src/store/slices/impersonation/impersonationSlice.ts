import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { logout } from '../auth/authThunks';
import {
  type ImpersonationState,
  readImpersonationFromStorage,
  writeImpersonationToStorage,
} from './impersonationStorage';

interface ImpersonationSliceState {
  active: ImpersonationState | null;
}

const initialState: ImpersonationSliceState = {
  active: readImpersonationFromStorage(),
};

const impersonationSlice = createSlice({
  name: 'impersonation',
  initialState,
  reducers: {
    startImpersonation: (state, action: PayloadAction<ImpersonationState>) => {
      state.active = action.payload;
      writeImpersonationToStorage(action.payload);
    },
    stopImpersonation: (state) => {
      state.active = null;
      writeImpersonationToStorage(null);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout.fulfilled, (state) => {
      state.active = null;
      writeImpersonationToStorage(null);
    });
  },
});

export const { startImpersonation, stopImpersonation } = impersonationSlice.actions;
export default impersonationSlice.reducer;
