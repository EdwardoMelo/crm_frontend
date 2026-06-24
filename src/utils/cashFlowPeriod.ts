export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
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

  return `${startDate.toLocaleDateString('pt-BR')} a ${endDate.toLocaleDateString('pt-BR')}`;
}
