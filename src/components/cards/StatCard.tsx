import { Box, Card, CardContent, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { CardMetricTooltip } from './CardMetricTooltip';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  tooltip?: string;
}

export function StatCard({ title, value, icon, subtitle, tooltip }: StatCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Typography variant="overline" color="text.secondary">
                {title}
              </Typography>
              {tooltip ? <CardMetricTooltip text={tooltip} /> : null}
            </Box>
            <Typography variant="h3" sx={{ mt: 1, mb: 0.5 }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          {icon && (
            <Box
              sx={{
                p: 1,
                borderRadius: 2,
                bgcolor: 'grey.100',
                color: 'primary.main',
                display: 'flex',
              }}
            >
              {icon}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
