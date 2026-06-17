import { Chip } from '@mui/material';
import { getStatusColor } from '@utils/statusLabels';

interface StatusChipProps {
  label: string;
  status?: string;
  size?: 'small' | 'medium';
}

export function StatusChip({ label, status, size = 'small' }: StatusChipProps) {
  const color = status ? getStatusColor(status) : 'default';

  return <Chip label={label} color={color} size={size} variant="outlined" />;
}
