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
import type { DashboardSummaryResponse } from '@app-types/response';
import { formatCurrency } from '@utils/index';

interface DashboardChartsProps {
  summary: DashboardSummaryResponse;
}

export function DashboardCharts({ summary }: DashboardChartsProps) {
  const monthlyData = [
    { name: 'Receita', valor: summary.receitaMes },
    { name: 'Despesas', valor: summary.despesaMes },
    { name: 'Lucro', valor: summary.lucroMes },
  ];

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => formatCurrency(Number(v))} width={100} />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Legend />
        <Bar dataKey="valor" name="Valor (R$)" fill="#2563EB" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function AccountsChart({ summary }: DashboardChartsProps) {
  const accountsData = [
    { name: 'A receber', valor: summary.contasReceber },
    { name: 'A pagar', valor: summary.contasPagar },
  ];

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={accountsData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => formatCurrency(Number(v))} width={100} />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Bar dataKey="valor" name="Valor (R$)" fill="#10B981" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
