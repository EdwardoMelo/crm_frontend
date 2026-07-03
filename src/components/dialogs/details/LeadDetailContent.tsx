import { DetailField } from '@components/dialogs/DetailField';
import { DetailSection } from '@components/dialogs/DetailSection';
import type { LeadResponse } from '@app-types/response';
import { formatDateTime } from '@utils/index';
import { leadStatusLabels } from '@utils/statusLabels';

interface LeadDetailContentProps {
  lead: LeadResponse;
}

export function LeadDetailContent({ lead }: LeadDetailContentProps) {
  return (
    <>
      <DetailSection title="Contato">
        <DetailField label="Nome" value={lead.nome} />
        <DetailField label="E-mail" value={lead.email} />
        <DetailField label="Telefone" value={lead.telefone} />
        <DetailField label="Empresa" value={lead.empresa} />
        <DetailField label="Origem" value={lead.origem} />
        <DetailField label="Status" value={leadStatusLabels[lead.status]} />
      </DetailSection>

      {lead.observacoes && (
        <DetailSection title="Observações">
          <DetailField label="Notas" value={lead.observacoes} fullWidth />
        </DetailSection>
      )}

      <DetailSection title="Registro">
        <DetailField label="Criado em" value={formatDateTime(lead.createdAt)} />
        <DetailField label="Atualizado em" value={formatDateTime(lead.updatedAt)} />
      </DetailSection>
    </>
  );
}
