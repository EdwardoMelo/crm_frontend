import {
  formatCashFlowPeriodLabel,
  isFullMonthDateRange,
  isFullYearDateRange,
} from '@utils/cashFlowPeriod';

export interface DashboardPeriodLabels {
  receita: string;
  despesa: string;
  lucro: string;
  contasReceber: string;
  contasPagar: string;
  resumoChart: string;
  contasPendentesChart: string;
}

function periodScopeLabel(periodStart: string | null, periodEnd: string | null): string {
  if (!periodStart && !periodEnd) {
    return 'em todos os períodos';
  }
  if (periodStart && periodEnd && isFullYearDateRange(periodStart, periodEnd)) {
    const year = new Date(`${periodStart}T12:00:00`).getFullYear();
    return `em ${year}`;
  }
  if (periodStart && periodEnd && isFullMonthDateRange(periodStart, periodEnd)) {
    return `em ${formatCashFlowPeriodLabel(periodStart, periodEnd)}`;
  }
  return 'no período selecionado';
}

export function getDashboardPeriodLabels(
  periodStart: string | null,
  periodEnd: string | null,
): DashboardPeriodLabels {
  const isAllPeriods = !periodStart && !periodEnd;
  const isFullMonth =
    periodStart !== null &&
    periodEnd !== null &&
    isFullMonthDateRange(periodStart, periodEnd);
  const isFullYear =
    periodStart !== null &&
    periodEnd !== null &&
    isFullYearDateRange(periodStart, periodEnd);

  if (isAllPeriods) {
    return {
      receita: 'Receita total',
      despesa: 'Despesas totais',
      lucro: 'Lucro total',
      contasReceber: 'Contas a receber',
      contasPagar: 'Contas a pagar',
      resumoChart: 'Resumo financeiro',
      contasPendentesChart: 'Contas pendentes',
    };
  }

  if (isFullYear) {
    const year = new Date(`${periodStart}T12:00:00`).getFullYear();
    return {
      receita: `Receita de ${year}`,
      despesa: `Despesas de ${year}`,
      lucro: `Lucro de ${year}`,
      contasReceber: `Contas a receber de ${year}`,
      contasPagar: `Contas a pagar de ${year}`,
      resumoChart: `Evolução mensal de ${year}`,
      contasPendentesChart: `Contas pendentes de ${year}`,
    };
  }

  if (isFullMonth) {
    const monthLabel = formatCashFlowPeriodLabel(periodStart, periodEnd);
    return {
      receita: `Receita de ${monthLabel}`,
      despesa: `Despesas de ${monthLabel}`,
      lucro: `Lucro de ${monthLabel}`,
      contasReceber: `Contas a receber de ${monthLabel}`,
      contasPagar: `Contas a pagar de ${monthLabel}`,
      resumoChart: `Resumo de ${monthLabel}`,
      contasPendentesChart: `Contas pendentes de ${monthLabel}`,
    };
  }

  return {
    receita: 'Receita do período',
    despesa: 'Despesas do período',
    lucro: 'Lucro do período',
    contasReceber: 'Contas a receber do período',
    contasPagar: 'Contas a pagar do período',
    resumoChart: 'Resumo do período',
    contasPendentesChart: 'Contas pendentes do período',
  };
}

export function getDashboardCardTooltips(
  periodStart: string | null,
  periodEnd: string | null,
) {
  const scope = periodScopeLabel(periodStart, periodEnd);

  return {
    receitaMes: `Soma das entradas já recebidas ${scope} — o dinheiro que efetivamente entrou no seu caixa.`,
    despesaMes: `Soma das despesas já pagas ${scope} — o que efetivamente saiu do seu caixa.`,
    lucroMes: `Receita efetiva menos despesas efetivas ${scope}. Mostra quanto sobrou (ou faltou) no período.`,
    contasReceber: `Valores que você ainda vai receber ${scope} — entradas cadastradas, mas ainda não recebidas.`,
    contasPagar: `Valores que você ainda vai pagar ${scope} — despesas cadastradas, mas ainda não quitadas.`,
    clientesAtivos: 'Quantidade de clientes cadastrados na sua base.',
    projetosAtivos: 'Projetos em planejamento, andamento ou pausados — trabalhos ainda não concluídos nem cancelados.',
  } as const;
}
