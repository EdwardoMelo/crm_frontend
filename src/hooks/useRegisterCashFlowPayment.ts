import { useCallback, useState } from 'react';
import { updateCashFlow } from '@store/slices/cashflow/cashFlowThunks';
import { showNotification } from '@store/slices/notification/notificationSlice';
import type { CashFlowResponse } from '@app-types/response';
import { useAppDispatch } from '@store/hooks';

export function useRegisterCashFlowPayment(onSuccess?: (updated: CashFlowResponse) => void) {
  const dispatch = useAppDispatch();
  const [payingId, setPayingId] = useState<number | null>(null);

  const registerPayment = useCallback(
    async (id: number): Promise<CashFlowResponse | null> => {
      setPayingId(id);
      const result = await dispatch(updateCashFlow({ id, data: { status: 'PAGO' } }));
      setPayingId(null);

      if (updateCashFlow.fulfilled.match(result)) {
        dispatch(showNotification({ message: 'Pagamento registrado', severity: 'success' }));
        onSuccess?.(result.payload);
        return result.payload;
      }

      dispatch(showNotification({ message: result.payload as string, severity: 'error' }));
      return null;
    },
    [dispatch, onSuccess],
  );

  return {
    registerPayment,
    payingId,
    isPaying: payingId !== null,
  };
}
