import { createSlice } from '@reduxjs/toolkit';
import type { ProjectResponse } from '@app-types/response';
import {
  createProject,
  deleteProject,
  fetchProjectById,
  fetchProjects,
  updateProject,
} from './projectThunks';

interface ProjectState {
  items: ProjectResponse[];
  selected: ProjectResponse | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: ProjectState = {
  items: [],
  selected: null,
  loading: false,
  saving: false,
  error: null,
};

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    clearSelectedProject: (state) => {
      state.selected = null;
    },
    clearProjectError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchProjectById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createProject.pending, (state) => {
        state.saving = true;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(createProject.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(updateProject.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
        state.selected = action.payload;
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(deleteProject.pending, (state) => {
        state.saving = true;
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter((p) => p.id !== action.payload);
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSelectedProject, clearProjectError } = projectSlice.actions;
export default projectSlice.reducer;
