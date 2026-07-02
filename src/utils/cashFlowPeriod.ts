export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const PERIOD_MIN_YEARS_BACK = 10;

export function getMaxSelectableYear(): number {
  return new Date().getFullYear();
}

export function getMinSelectableYear(): number {
  return getMaxSelectableYear() - PERIOD_MIN_YEARS_BACK;
}

export function getCurrentMonthDateRange(): { start: string; end: string } {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return {
    start: toDateInputValue(start),
    end: toDateInputValue(end),
  };
}

export function isFullMonthDateRange(start: string, end: string): boolean {
  const startDate = new Date(`${start}T12:00:00`);
  const endDate = new Date(`${end}T12:00:00`);
  return (
    startDate.getDate() === 1 &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getFullYear() === endDate.getFullYear() &&
    endDate.getDate() === new Date(endDate.getFullYear(), endDate.getMonth() + 1, 0).getDate()
  );
}

export function getMonthDateRange(year: number, month: number): { start: string; end: string } {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0);
  return {
    start: toDateInputValue(start),
    end: toDateInputValue(end),
  };
}

export function getYearDateRange(year: number): { start: string; end: string } {
  return {
    start: `${year}-01-01`,
    end: `${year}-12-31`,
  };
}

export function isFullYearDateRange(start: string, end: string): boolean {
  const startDate = new Date(`${start}T12:00:00`);
  const endDate = new Date(`${end}T12:00:00`);
  return (
    startDate.getFullYear() === endDate.getFullYear() &&
    startDate.getMonth() === 0 &&
    startDate.getDate() === 1 &&
    endDate.getMonth() === 11 &&
    endDate.getDate() === 31
  );
}

export function getSelectedYearFromRange(
  start: string | null,
  end: string | null,
): number | null {
  if (!start || !end || !isFullYearDateRange(start, end)) return null;
  return new Date(`${start}T12:00:00`).getFullYear();
}

export function getSelectedMonthFromRange(
  start: string | null,
  end: string | null,
): { year: number; month: number } | null {
  if (!start || !end || !isFullMonthDateRange(start, end)) return null;
  const startDate = new Date(`${start}T12:00:00`);
  return { year: startDate.getFullYear(), month: startDate.getMonth() + 1 };
}

const MONTH_SHORT_LABELS = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
] as const;

export function getMonthPickerOptions(): Array<{ month: number; shortLabel: string }> {
  return MONTH_SHORT_LABELS.map((shortLabel, index) => ({
    month: index + 1,
    shortLabel,
  }));
}

export function formatCashFlowPeriodLabel(start: string | null, end: string | null): string {
  if (!start && !end) {
    return 'Todos os períodos';
  }

  if (!start || !end) {
    const single = start ?? end!;
    const date = new Date(`${single}T12:00:00`);
    return date.toLocaleDateString('pt-BR');
  }

  const startDate = new Date(`${start}T12:00:00`);
  const endDate = new Date(`${end}T12:00:00`);

  if (isFullMonthDateRange(start, end)) {
    const label = startDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  if (isFullYearDateRange(start, end)) {
    return `Ano de ${startDate.getFullYear()}`;
  }

  return `${startDate.toLocaleDateString('pt-BR')} a ${endDate.toLocaleDateString('pt-BR')}`;
}
