import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, Box, Button, IconButton, Toolbar, Typography } from '@mui/material';
import { AppBreadcrumbs } from '@components/layout/AppBreadcrumbs';
import { resolveRouteTitle, routeTitles } from '@routes/menuConfig';
import { logout } from '@store/slices/auth/authThunks';
import { setMobileDrawerOpen } from '@store/slices/layout/layoutSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { useLocation, useNavigate } from 'react-router-dom';

export function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppSelector((state) => state.auth);

  const title =
    routeTitles[location.pathname] ??
    resolveRouteTitle(location.pathname) ??
    (location.pathname.includes('/projetos/') ? 'Detalhes do Projeto' : 'Domidy CRM');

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
            <Button
              variant="text"
              size="small"
              onClick={() => navigate('/perfil')}
              sx={{ textTransform: 'none', color: 'text.secondary', maxWidth: 200 }}
            >
              <Typography variant="body2" noWrap>
                {user.nome}
              </Typography>
            </Button>
          </Box>
        )}
        <IconButton onClick={() => { dispatch(logout()); navigate('/'); }} title="Sair">
          <LogoutIcon fontSize="small" />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
