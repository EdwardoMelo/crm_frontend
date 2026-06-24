export const adminMenuItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: 'Dashboard' },
  { path: '/admin/tenants', label: 'Tenants', icon: 'Business' },
] as const;

export const adminRouteTitles: Record<string, string> = {
  '/admin/dashboard': 'Dashboard Admin',
  '/admin/tenants': 'Tenants',
};
