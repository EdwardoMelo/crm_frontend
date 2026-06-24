import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import {
  Box,
  Button,
  IconButton,
  Menu,
  Stack,
  Typography,
} from '@mui/material';
import {
  formatCashFlowPeriodLabel,
  getMonthDateRange,
  getMonthPickerOptions,
  getSelectedMonthFromRange,
} from '@utils/cashFlowPeriod';
import { useMemo, useState, type MouseEvent } from 'react';

interface CashFlowPeriodMenuProps {
  periodStart: string | null;
  periodEnd: string | null;
  onPeriodChange: (start: string, end: string) => void;
}

export function CashFlowPeriodMenu({
  periodStart,
  periodEnd,
  onPeriodChange,
}: CashFlowPeriodMenuProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const selectedMonth = getSelectedMonthFromRange(periodStart, periodEnd);
  const [menuYear, setMenuYear] = useState(() => selectedMonth?.year ?? new Date().getFullYear());

  const periodLabel = useMemo(
    () => formatCashFlowPeriodLabel(periodStart, periodEnd),
    [periodStart, periodEnd],
  );

  const monthOptions = useMemo(() => getMonthPickerOptions(), []);

  const openMenu = (event: MouseEvent<HTMLElement>) => {
    const fallbackYear = periodStart
      ? new Date(`${periodStart}T12:00:00`).getFullYear()
      : new Date().getFullYear();
    setMenuYear(selectedMonth?.year ?? fallbackYear);
    setAnchorEl(event.currentTarget);
  };

  const closeMenu = () => setAnchorEl(null);

  const selectMonth = (month: number) => {
    const range = getMonthDateRange(menuYear, month);
    onPeriodChange(range.start, range.end);
    closeMenu();
  };

  return (
    <>
      <Button
        variant="outlined"
        color="primary"
        startIcon={<CalendarMonthIcon />}
        endIcon={<KeyboardArrowDownIcon />}
        onClick={openMenu}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchorEl)}
        aria-label={`Selecionar período. Atual: ${periodLabel}`}
        sx={{
          textTransform: 'none',
          fontWeight: 500,
          borderRadius: 2,
          px: 1.5,
        }}
      >
        Balanço de {periodLabel}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={closeMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{
          paper: {
            sx: { mt: 0.5, px: 2, py: 1.5, minWidth: 280 },
          },
        }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <IconButton
            size="small"
            aria-label="Ano anterior"
            onClick={() => setMenuYear((year) => year - 1)}
          >
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {menuYear}
          </Typography>
          <IconButton
            size="small"
            aria-label="Próximo ano"
            onClick={() => setMenuYear((year) => year + 1)}
          >
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0.75,
          }}
        >
          {monthOptions.map(({ month, shortLabel }) => {
            const isSelected =
              selectedMonth?.year === menuYear && selectedMonth?.month === month;

            return (
              <Button
                key={month}
                size="small"
                variant={isSelected ? 'contained' : 'text'}
                color={isSelected ? 'primary' : 'inherit'}
                onClick={() => selectMonth(month)}
                sx={{
                  minWidth: 0,
                  py: 0.75,
                  fontSize: '0.8125rem',
                  fontWeight: isSelected ? 600 : 400,
                  color: isSelected ? undefined : 'text.secondary',
                }}
              >
                {shortLabel}
              </Button>
            );
          })}
        </Box>
      </Menu>
    </>
  );
}
