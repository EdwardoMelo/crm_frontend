import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, Box, IconButton, Toolbar, Typography } from '@mui/material';
import { adminRouteTitles } from '@routes/adminMenuConfig';
import { logout } from '@store/slices/auth/authThunks';
import { setMobileDrawerOpen } from '@store/slices/layout/layoutSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { useLocation, useNavigate } from 'react-router-dom';

export function AdminHeader() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppSelector((state) => state.auth);

  const title = adminRouteTitles[location.pathname] ?? 'Admin Plataforma';

  return (
    <AppBar position="sticky" color="default" elevation={0}>
      <Toolbar sx={{ gap: 2, minHeight: { xs: 56, sm: 64 } }}>
        <IconButton
          edge="start"
          sx={{ display: { md: 'none' } }}
          onClick={() => dispatch(setMobileDrawerOpen(true))}
        >
          <MenuIcon />
        </IconButton>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h5" noWrap>
            {title}
          </Typography>
          {user && (
            <Typography variant="body2" color="text.secondary" noWrap>
              {user.nome}
            </Typography>
          )}
        </Box>
        <IconButton
          onClick={() => {
            dispatch(logout());
            navigate('/');
          }}
          title="Sair"
        >
          <LogoutIcon fontSize="small" />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
