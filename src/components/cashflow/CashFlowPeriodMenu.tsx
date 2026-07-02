import { PeriodMenu } from '@components/common/PeriodMenu';

interface CashFlowPeriodMenuProps {
  periodStart: string | null;
  periodEnd: string | null;
  onPeriodChange: (start: string, end: string) => void;
}

export function CashFlowPeriodMenu(props: CashFlowPeriodMenuProps) {
  return <PeriodMenu {...props} labelPrefix="Balanço de" />;
}
