export interface InstallmentPreviewRow {
  installmentNumber: number;
  amount: number;
  dueDate: string;
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

function addMonths(date: Date, months: number): Date {
  const d = new Date(date);
  d.setHours(12, 0, 0, 0);
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() < day) d.setDate(0);
  return d;
}

export function calculateInstallmentPreviews(
  totalAmount: number,
  installmentCount: number,
  firstDueDate: string,
  interestRatePercent?: number,
): InstallmentPreviewRow[] {
  if (!firstDueDate || installmentCount < 1 || totalAmount <= 0) return [];

  const totalWithInterest =
    interestRatePercent != null && interestRatePercent > 0
      ? roundMoney(totalAmount * (1 + interestRatePercent / 100))
      : totalAmount;

  const baseAmount = roundMoney(totalWithInterest / installmentCount);
  let allocated = 0;
  const first = new Date(firstDueDate);

  return Array.from({ length: installmentCount }, (_, index) => {
    const n = index + 1;
    const isLast = n === installmentCount;
    const amount = isLast ? roundMoney(totalWithInterest - allocated) : baseAmount;
    allocated = roundMoney(allocated + amount);
    return {
      installmentNumber: n,
      amount,
      dueDate: addMonths(first, index).toISOString().slice(0, 10),
    };
  });
}
