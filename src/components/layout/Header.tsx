import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, Box, IconButton, Toolbar, Typography } from '@mui/material';
import { AppBreadcrumbs } from '@components/layout/AppBreadcrumbs';
import { routeTitles } from '@routes/menuConfig';
import { logout } from '@store/slices/auth/authThunks';
import { setMobileDrawerOpen } from '@store/slices/layout/layoutSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { useLocation } from 'react-router-dom';

export function Header() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { user } = useAppSelector((state) => state.auth);

  const title =
    routeTitles[location.pathname] ??
    (location.pathname.includes('/projetos/') ? 'Detalhes do Projeto' : 'CRM Financeiro');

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
          <AppBreadcrumbs />
        </Box>
        {user && (
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" color="text.secondary" noWrap>
              {user.nome}
            </Typography>
          </Box>
        )}
        <IconButton onClick={() => dispatch(logout())} title="Sair">
          <LogoutIcon fontSize="small" />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
