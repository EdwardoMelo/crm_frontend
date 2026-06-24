import { Box, CssBaseline, Drawer, useMediaQuery, useTheme } from '@mui/material';
import { AdminHeader } from '@components/layout/AdminHeader';
import { AdminSidebar } from '@components/layout/AdminSidebar';
import { SIDEBAR_COLLAPSED_WIDTH, SIDEBAR_WIDTH } from '@components/layout/Sidebar';
import { setMobileDrawerOpen } from '@store/slices/layout/layoutSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { Outlet } from 'react-router-dom';

export function AdminLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useAppDispatch();
  const { sidebarCollapsed, mobileDrawerOpen } = useAppSelector((state) => state.layout);

  const sidebarWidth = isMobile ? SIDEBAR_WIDTH : sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        {!isMobile && (
          <Box
            component="nav"
            sx={{
              width: sidebarWidth,
              flexShrink: 0,
              borderRight: 1,
              borderColor: 'divider',
              position: 'sticky',
              top: 0,
              height: '100vh',
              transition: 'width 0.2s ease',
            }}
          >
            <AdminSidebar />
          </Box>
        )}

        {isMobile && (
          <Drawer
            open={mobileDrawerOpen}
            onClose={() => dispatch(setMobileDrawerOpen(false))}
            ModalProps={{ keepMounted: true }}
          >
            <AdminSidebar onNavigate={() => dispatch(setMobileDrawerOpen(false))} collapsed={false} />
          </Drawer>
        )}

        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <AdminHeader />
          <Box
            component="main"
            sx={{
              flex: 1,
              overflow: 'auto',
              px: { xs: 2, sm: 3, md: 4 },
              py: 3,
              maxWidth: 1400,
              width: '100%',
              mx: 'auto',
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </>
  );
}
