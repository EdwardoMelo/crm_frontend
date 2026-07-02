import { Breadcrumbs, Link, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { resolveRouteTitle, routeTitles } from '@routes/menuConfig';

export function AppBreadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  const crumbs: { label: string; path: string }[] = [{ label: 'Início', path: '/dashboard' }];

  if (location.pathname === '/dashboard') {
    crumbs.push({ label: 'Dashboard', path: '/dashboard' });
  } else {
    let path = '';
    segments.forEach((segment) => {
      path += `/${segment}`;
      const label =
        routeTitles[path] ??
        resolveRouteTitle(path) ??
        (segment === 'detalhes' ? 'Detalhes' : segment.charAt(0).toUpperCase() + segment.slice(1));
      crumbs.push({ label, path });
    });
  }

  return (
    <Breadcrumbs aria-label="breadcrumb" sx={{ fontSize: 13 }}>
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;
        if (isLast) {
          return (
            <Typography key={crumb.path} color="text.primary" sx={{ fontSize: 13 }}>
              {crumb.label}
            </Typography>
          );
        }
        return (
          <Link
            key={crumb.path}
            component={RouterLink}
            to={crumb.path}
            underline="hover"
            color="text.secondary"
            sx={{ fontSize: 13 }}
          >
            {crumb.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
}
