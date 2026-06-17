import { createSlice } from '@reduxjs/toolkit';

interface LayoutState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  mobileDrawerOpen: boolean;
}

const initialState: LayoutState = {
  sidebarOpen: true,
  sidebarCollapsed: false,
  mobileDrawerOpen: false,
};

const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    toggleSidebarCollapsed: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setMobileDrawerOpen: (state, action: { payload: boolean }) => {
      state.mobileDrawerOpen = action.payload;
    },
  },
});

export const { toggleSidebarCollapsed, setMobileDrawerOpen } = layoutSlice.actions;
export default layoutSlice.reducer;
