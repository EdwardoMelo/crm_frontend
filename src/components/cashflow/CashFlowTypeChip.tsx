import { StatusChip } from '@components/common/StatusChip';
import type { CashFlowType } from '@app-types/enums';
import { cashFlowTypeLabels, getCashFlowTypeColor } from '@utils/statusLabels';

interface CashFlowTypeChipProps {
  type: CashFlowType;
}

export function CashFlowTypeChip({ type }: CashFlowTypeChipProps) {
  return (
    <StatusChip label={cashFlowTypeLabels[type]} color={getCashFlowTypeColor(type)} />
  );
}
