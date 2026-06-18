import { Box, Tooltip } from '@mui/material';
import { formatCurrency } from '@utils/index';

interface ValueMetricBarProps {
  value: number;
  maxValue: number;
  color: string;
  label: string;
}

export function ValueMetricBar({ value, maxValue, color, label }: ValueMetricBarProps) {
  const widthPercent =
    maxValue > 0 ? Math.min(100, Math.max((value / maxValue) * 100, value > 0 ? 6 : 0)) : 0;

  return (
    <Tooltip title={`${label}: ${formatCurrency(value)}`} arrow placement="top">
      <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', py: 1.25 }}>
        <Box
          sx={{
            height: 10,
            width: `${widthPercent}%`,
            minWidth: value > 0 ? 10 : 0,
            borderRadius: 1,
            bgcolor: color,
            transition: 'width 0.25s ease',
          }}
        />
      </Box>
    </Tooltip>
  );
}
