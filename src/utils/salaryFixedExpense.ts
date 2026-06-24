import type { EmployeeResponse, FixedExpenseResponse } from '@app-types/response';
import { computeEndsOnFromPreset, todayLocalDateString } from '@utils/vigencyPresets';

export function buildSalaryFixedExpenseDefaults(
  employee: EmployeeResponse,
): Partial<FixedExpenseResponse> {
  const today = todayLocalDateString();

  return {
    description: `Salário — ${employee.nome}`,
    amount: employee.salarioBase ?? 0,
    category: 'Folha de pagamento',
    dueDayOfMonth: 5,
    startsOn: today,
    endsOn: computeEndsOnFromPreset(today, '1m'),
    active: true,
    employeeId: employee.id,
  };
}
