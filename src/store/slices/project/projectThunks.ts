import { createAsyncThunk } from '@reduxjs/toolkit';
import { ProjectService } from '@services/ProjectService';
import type { CreateProjectRequest, ListSortParams, UpdateProjectRequest } from '@app-types/request';
import { getErrorMessage } from '@utils/index';

export const fetchProjects = createAsyncThunk(
  'project/fetchAll',
  async (params: ListSortParams | undefined, { rejectWithValue }) => {
    try {
      return await ProjectService.getAll(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchProjectById = createAsyncThunk(
  'project/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      return await ProjectService.getById(id);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createProject = createAsyncThunk(
  'project/create',
  async (payload: CreateProjectRequest, { rejectWithValue }) => {
    try {
      return await ProjectService.create(payload);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateProject = createAsyncThunk(
  'project/update',
  async ({ id, data }: { id: number; data: UpdateProjectRequest }, { rejectWithValue }) => {
    try {
      return await ProjectService.update(id, data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteProject = createAsyncThunk(
  'project/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await ProjectService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
