import { Chip, type ChipProps } from '@mui/material';
import { getStatusColor } from '@utils/statusLabels';

interface StatusChipProps {
  label: string;
  status?: string;
  color?: ChipProps['color'];
  size?: 'small' | 'medium';
}

export function StatusChip({ label, status, color, size = 'small' }: StatusChipProps) {
  const chipColor = color ?? (status ? getStatusColor(status) : 'default');

  return <Chip label={label} color={chipColor} size={size} variant="outlined" />;
}
