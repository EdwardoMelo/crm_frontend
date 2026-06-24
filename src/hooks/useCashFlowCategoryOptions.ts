import { useEffect, useState } from 'react';
import type { CashFlowType } from '@app-types/enums';
import { CashFlowService } from '@services/CashFlowService';

export function useCashFlowCategoryOptions(flowType?: CashFlowType) {
  const [tenantCategories, setTenantCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    CashFlowService.getCategories(flowType ? { tipo: flowType } : undefined)
      .then((response) => {
        if (!cancelled) {
          setTenantCategories(response.categories);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTenantCategories([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [flowType]);

  return { tenantCategories, loading };
}
