import type { CashFlowResponse, ProjectResponse } from '@app-types/response';

export type ConversionMovementPreset = 'entrada' | 'pagamento' | 'sinal';

function todayLocalDate(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function defaultSinalAmount(projectTotal: number): number {
  return roundCurrency(projectTotal * 0.3);
}

export function buildConversionCashFlowDefaults(
  project: ProjectResponse,
  preset: ConversionMovementPreset,
  sinalAmount?: number,
): Partial<CashFlowResponse> {
  const today = todayLocalDate();
  const base = {
    tipo: 'ENTRADA' as const,
    projectId: project.id,
    clientId: project.clienteId,
    dataCompetencia: today,
    dataPagamento: today,
  };

  switch (preset) {
    case 'entrada':
      return {
        ...base,
        descricao: `Entrada — ${project.titulo}`,
        valor: project.valorTotal,
        status: 'PENDENTE',
        categoria: 'Receita de projeto',
      };
    case 'pagamento':
      return {
        ...base,
        descricao: `Pagamento — ${project.titulo}`,
        valor: project.valorTotal,
        status: 'PAGO',
        categoria: 'Receita de projeto',
      };
    case 'sinal':
      return {
        ...base,
        descricao: `Sinal — ${project.titulo}`,
        valor: sinalAmount ?? defaultSinalAmount(project.valorTotal),
        status: 'PENDENTE',
        categoria: 'Sinal de projeto',
      };
  }
}
