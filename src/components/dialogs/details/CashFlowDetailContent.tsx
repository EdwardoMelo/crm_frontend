import { DetailField } from '@components/dialogs/DetailField';
import { DetailSection } from '@components/dialogs/DetailSection';
import { StatusChip } from '@components/common/StatusChip';
import type { CashFlowResponse } from '@app-types/response';
import { cashFlowStatusLabels, cashFlowTypeLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate, formatDateTime } from '@utils/index';

interface CashFlowDetailContentProps {
  cashFlow: CashFlowResponse;
  clientName?: string;
  projectTitle?: string;
  employeeName?: string;
}

export function CashFlowDetailContent({
  cashFlow,
  clientName,
  projectTitle,
  employeeName,
}: CashFlowDetailContentProps) {
  return (
    <>
      <DetailSection title="Movimentação">
        <DetailField label="Descrição" value={cashFlow.descricao} fullWidth />
        <DetailField label="Valor" value={formatCurrency(cashFlow.valor)} />
        <DetailField
          label="Tipo"
          value={
            <StatusChip label={cashFlowTypeLabels[cashFlow.tipo]} />
          }
        />
        <DetailField
          label="Status"
          value={
            <StatusChip
              label={cashFlowStatusLabels[cashFlow.status]}
              status={cashFlow.status}
            />
          }
        />
        <DetailField label="Categoria" value={cashFlow.categoria} />
        <DetailField label="Competência" value={formatDate(cashFlow.dataCompetencia)} />
        <DetailField label="Pagamento" value={formatDate(cashFlow.dataPagamento)} />
      </DetailSection>

      <DetailSection title="Vínculos">
        <DetailField label="Cliente" value={clientName ?? (cashFlow.clientId ? `#${cashFlow.clientId}` : '—')} />
        <DetailField label="Projeto" value={projectTitle ?? (cashFlow.projectId ? `#${cashFlow.projectId}` : '—')} />
        <DetailField label="Funcionário" value={employeeName ?? (cashFlow.employeeId ? `#${cashFlow.employeeId}` : '—')} />
      </DetailSection>

      <DetailSection title="Registro">
        <DetailField label="Criado em" value={formatDateTime(cashFlow.createdAt)} />
        <DetailField label="Atualizado em" value={formatDateTime(cashFlow.updatedAt)} />
      </DetailSection>
    </>
  );
}
