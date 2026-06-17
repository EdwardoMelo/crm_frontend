import { createAsyncThunk } from '@reduxjs/toolkit';
import { TOKEN_KEY } from '@api/api';
import { AuthService } from '@services/AuthService';
import type { LoginRequest } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const login = createAsyncThunk(
  'auth/login',
  async (payload: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await AuthService.login(payload);
      localStorage.setItem(TOKEN_KEY, response.accessToken);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchMe = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    return await AuthService.me();
  } catch (error) {
    localStorage.removeItem(TOKEN_KEY);
    return rejectWithValue(getErrorMessage(error));
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem(TOKEN_KEY);
});
