import { Box, Tab, Tabs } from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';

const tabs = [
  { label: 'Lançamentos', path: '/fluxo-de-caixa' },
  { label: 'Despesas fixas', path: '/fluxo-de-caixa/despesas-fixas' },
  { label: 'Ganhos fixos', path: '/fluxo-de-caixa/ganhos-fixos' },
  { label: 'Parcelamentos', path: '/fluxo-de-caixa/parcelamentos' },
] as const;

export function CashFlowSubNav() {
  const location = useLocation();
  const current =
    tabs.find((t) => location.pathname === t.path)?.path ??
    (location.pathname.startsWith('/fluxo-de-caixa') ? '/fluxo-de-caixa' : false);

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
      <Tabs value={current || false} variant="scrollable" scrollButtons="auto">
        {tabs.map((tab) => (
          <Tab
            key={tab.path}
            label={tab.label}
            value={tab.path}
            component={NavLink}
            to={tab.path}
            sx={{ textTransform: 'none' }}
          />
        ))}
      </Tabs>
    </Box>
  );
}
