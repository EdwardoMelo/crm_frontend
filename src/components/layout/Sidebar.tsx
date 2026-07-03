import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import BadgeIcon from '@mui/icons-material/Badge';
import BusinessIcon from '@mui/icons-material/Business';
import EmailIcon from '@mui/icons-material/Email';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import PeopleIcon from '@mui/icons-material/People';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import WorkIcon from '@mui/icons-material/Work';
import {
  Box,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from '@mui/material';
import { menuItems } from '@routes/menuConfig';
import { toggleSidebarCollapsed } from '@store/slices/layout/layoutSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { NavLink, useLocation } from 'react-router-dom';

const SIDEBAR_WIDTH = 260;
const SIDEBAR_COLLAPSED_WIDTH = 72;

const iconMap = {
  Dashboard: DashboardIcon,
  FilterAlt: FilterAltIcon,
  People: PeopleIcon,
  RequestQuote: RequestQuoteIcon,
  Work: WorkIcon,
  AccountBalance: AccountBalanceIcon,
  Badge: BadgeIcon,
  Business: BusinessIcon,
  Email: EmailIcon,
};

interface SidebarProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function Sidebar({ collapsed: collapsedProp, onNavigate }: SidebarProps) {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { sidebarCollapsed } = useAppSelector((state) => state.layout);
  const collapsed = collapsedProp ?? sidebarCollapsed;
  const width = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  const activeMenuPath = menuItems
    .filter(
      ({ path }) =>
        location.pathname === path || location.pathname.startsWith(`${path}/`),
    )
    .map(({ path }) => path)
    .sort((a, b) => b.length - a.length)[0];

  return (
    <Box
      sx={{
        width,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        transition: 'width 0.2s ease',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ px: collapsed ? 1 : 2.5, py: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
        {!collapsed && (
          <Typography variant="h6" sx={{ fontWeight: 700 }} color="primary.main" noWrap>
            Domidy CRM
          </Typography>
        )}
        {collapsed && (
          <Typography variant="h6" sx={{ fontWeight: 700, mx: 'auto' }} color="primary.main">
            D
          </Typography>
        )}
      </Box>
      <Divider />
      <List sx={{ flex: 1, py: 1, px: 1 }}>
        {menuItems.map((item) => {
          const Icon = iconMap[item.icon];
          const active = item.path === activeMenuPath;

          const button = (
            <ListItemButton
              component={NavLink}
              to={item.path}
              onClick={onNavigate}
              selected={active}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                minHeight: 44,
                justifyContent: collapsed ? 'center' : 'flex-start',
                px: collapsed ? 1 : 2,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  '& .MuiListItemIcon-root': { color: 'primary.contrastText' },
                  '&:hover': { bgcolor: 'primary.dark' },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: collapsed ? 0 : 40,
                  justifyContent: 'center',
                  color: active ? 'inherit' : 'text.secondary',
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary={item.label}
                  slotProps={{ primary: { sx: { fontSize: 14 } } }}
                />
              )}
            </ListItemButton>
          );

          return collapsed ? (
            <Tooltip key={item.path} title={item.label} placement="right">
              {button}
            </Tooltip>
          ) : (
            <Box key={item.path}>{button}</Box>
          );
        })}
      </List>
      {!onNavigate && (
        <Box sx={{ p: 1, borderTop: 1, borderColor: 'divider' }}>
          <IconButton onClick={() => dispatch(toggleSidebarCollapsed())} size="small" sx={{ width: '100%' }}>
            {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </Box>
      )}
    </Box>
  );
}

export { SIDEBAR_WIDTH, SIDEBAR_COLLAPSED_WIDTH };
