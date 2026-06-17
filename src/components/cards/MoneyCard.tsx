import { Box, Card, CardContent, Typography } from '@mui/material';
import { formatCurrency } from '@utils/index';

interface MoneyCardProps {
  title: string;
  value: number;
  variant?: 'default' | 'success' | 'error' | 'warning';
}

const variantColors = {
  default: { bg: 'grey.100', color: 'text.primary' },
  success: { bg: 'success.light', color: 'success.dark' },
  error: { bg: 'error.light', color: 'error.dark' },
  warning: { bg: 'warning.light', color: 'warning.dark' },
};

export function MoneyCard({ title, value, variant = 'default' }: MoneyCardProps) {
  const colors = variantColors[variant];

  return (
    <Card>
      <CardContent>
        <Typography variant="overline" color="text.secondary">
          {title}
        </Typography>
        <Box
          sx={{
            mt: 1,
            p: 2,
            borderRadius: 2,
            bgcolor: colors.bg,
          }}
        >
          <Typography variant="h3" sx={{ color: colors.color }}>
            {formatCurrency(value)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
