import { DetailField } from '@components/dialogs/DetailField';
import { DetailSection } from '@components/dialogs/DetailSection';
import { StatusChip } from '@components/common/StatusChip';
import type { EmployeeResponse } from '@app-types/response';
import { tipoContratacaoLabels } from '@utils/statusLabels';
import { formatCurrency, formatDateTime } from '@utils/index';

interface EmployeeDetailContentProps {
  employee: EmployeeResponse;
}

export function EmployeeDetailContent({ employee }: EmployeeDetailContentProps) {
  return (
    <>
      <DetailSection title="Dados pessoais">
        <DetailField label="Nome" value={employee.nome} />
        <DetailField label="E-mail" value={employee.email} />
        <DetailField label="Telefone" value={employee.telefone} />
        <DetailField label="Cargo" value={employee.cargo} />
      </DetailSection>

      <DetailSection title="Contratação">
        <DetailField
          label="Tipo"
          value={
            <StatusChip
              label={tipoContratacaoLabels[employee.tipoContratacao] ?? employee.tipoContratacao}
            />
          }
        />
        <DetailField
          label="Salário base"
          value={employee.salarioBase != null ? formatCurrency(employee.salarioBase) : '—'}
        />
        <DetailField
          label="Situação"
          value={
            <StatusChip
              label={employee.ativo ? 'Ativo' : 'Inativo'}
              status={employee.ativo ? 'PAGO' : 'CANCELADO'}
            />
          }
        />
      </DetailSection>

      <DetailSection title="Registro">
        <DetailField label="Criado em" value={formatDateTime(employee.createdAt)} />
        <DetailField label="Atualizado em" value={formatDateTime(employee.updatedAt)} />
      </DetailSection>
    </>
  );
}
