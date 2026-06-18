import { Box, Typography } from '@mui/material';
import { DetailField } from '@components/dialogs/DetailField';
import { DetailSection } from '@components/dialogs/DetailSection';
import { ValueMetricBar } from '@components/tables/ValueMetricBar';
import type { ClientResponse } from '@app-types/response';
import { formatCurrency, formatDateTime } from '@utils/index';

function conversionRate(orcado: number, vendido: number): string {
  if (orcado <= 0) return '—';
  return `${Math.round((vendido / orcado) * 100)}%`;
}

interface ClientDetailContentProps {
  client: ClientResponse;
}

export function ClientDetailContent({ client }: ClientDetailContentProps) {
  return (
    <>
      <DetailSection title="Contato">
        <DetailField label="Nome" value={client.nome} />
        <DetailField label="E-mail" value={client.email} />
        <DetailField label="Telefone" value={client.telefone} />
        <DetailField label="Empresa" value={client.empresa} />
        <DetailField label="Documento" value={client.documento} />
      </DetailSection>

      <DetailSection title="Performance comercial">
        <DetailField label="Valor orçado" value={formatCurrency(client.valorOrcado)} />
        <DetailField label="Valor vendido" value={formatCurrency(client.valorVendido)} />
        <DetailField label="Taxa de conversão" value={conversionRate(client.valorOrcado, client.valorVendido)} />
        <Box sx={{ gridColumn: '1 / -1' }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
            Comparativo
          </Typography>
          <ValueMetricBar
            value={client.valorOrcado}
            maxValue={Math.max(client.valorOrcado, client.valorVendido, 1)}
            color="#F59E0B"
            label="Orçado"
          />
          <ValueMetricBar
            value={client.valorVendido}
            maxValue={Math.max(client.valorOrcado, client.valorVendido, 1)}
            color="#10B981"
            label="Vendido"
          />
        </Box>
      </DetailSection>

      {client.observacoes && (
        <DetailSection title="Observações">
          <DetailField label="Notas" value={client.observacoes} fullWidth />
        </DetailSection>
      )}

      <DetailSection title="Registro">
        <DetailField label="Criado em" value={formatDateTime(client.createdAt)} />
        <DetailField label="Atualizado em" value={formatDateTime(client.updatedAt)} />
      </DetailSection>
    </>
  );
}
