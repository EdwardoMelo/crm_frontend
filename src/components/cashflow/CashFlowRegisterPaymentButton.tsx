import PaidIcon from '@mui/icons-material/Paid';
import { Button } from '@mui/material';
import type { CashFlowResponse } from '@app-types/response';

interface CashFlowRegisterPaymentButtonProps {
  cashFlow: CashFlowResponse;
  onRegisterPayment: () => void;
  loading?: boolean;
}

export function CashFlowRegisterPaymentButton({
  cashFlow,
  onRegisterPayment,
  loading,
}: CashFlowRegisterPaymentButtonProps) {
  if (cashFlow.status !== 'PENDENTE') {
    return null;
  }

  return (
    <Button
      variant="contained"
      color="success"
      startIcon={<PaidIcon />}
      onClick={onRegisterPayment}
      disabled={loading}
    >
      Registrar pagamento
    </Button>
  );
}
