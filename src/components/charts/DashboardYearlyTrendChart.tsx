import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DashboardMonthSummaryResponse } from '@app-types/response';
import { formatCurrency } from '@utils/index';
import { getMonthPickerOptions } from '@utils/cashFlowPeriod';
import { useMemo } from 'react';

interface DashboardYearlyTrendChartProps {
  data: DashboardMonthSummaryResponse[];
}

export function DashboardYearlyTrendChart({ data }: DashboardYearlyTrendChartProps) {
  const chartData = useMemo(() => {
    const monthLabels = getMonthPickerOptions();
    return data.map((item) => ({
      ...item,
      label: monthLabels[item.month - 1]?.shortLabel ?? String(item.month),
    }));
  }, [data]);

  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="label" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => formatCurrency(Number(v))} width={100} />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Legend />
        <Bar dataKey="receita" name="Receita" fill="#10B981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="despesa" name="Despesas" fill="#EF4444" radius={[4, 4, 0, 0]} />
        <Bar dataKey="lucro" name="Lucro" fill="#2563EB" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
