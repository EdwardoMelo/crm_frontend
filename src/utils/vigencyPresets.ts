export type VigencyPreset = '1m' | '6m' | '1y' | 'custom';

export const VIGENCY_PRESET_OPTIONS: { value: VigencyPreset; label: string }[] = [
  { value: '1m', label: '1 mês' },
  { value: '6m', label: '6 meses' },
  { value: '1y', label: '1 ano' },
  { value: 'custom', label: 'Outro' },
];

export function todayLocalDateString(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addMonthsToDateString(dateStr: string, months: number): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setMonth(date.getMonth() + months);
  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, '0');
  const nextDay = String(date.getDate()).padStart(2, '0');
  return `${nextYear}-${nextMonth}-${nextDay}`;
}

export function computeEndsOnFromPreset(
  startsOn: string,
  preset: Exclude<VigencyPreset, 'custom'>,
): string {
  const months = preset === '1m' ? 1 : preset === '6m' ? 6 : 12;
  return addMonthsToDateString(startsOn, months);
}

export function inferPresetFromRange(startsOn: string, endsOn: string): VigencyPreset {
  if (!startsOn || !endsOn) return 'custom';

  for (const preset of ['1m', '6m', '1y'] as const) {
    if (endsOn === computeEndsOnFromPreset(startsOn, preset)) {
      return preset;
    }
  }

  return 'custom';
}

export function installmentCountFromPreset(preset: Exclude<VigencyPreset, 'custom'>): number {
  if (preset === '1m') return 1;
  if (preset === '6m') return 6;
  return 12;
}
