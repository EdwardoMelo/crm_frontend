import { Box, Link, Typography } from '@mui/material';
import { DetailField } from '@components/dialogs/DetailField';
import { DetailSection } from '@components/dialogs/DetailSection';
import { StatusChip } from '@components/common/StatusChip';
import type { BudgetFileResponse, BudgetResponse } from '@app-types/response';
import { budgetStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate, formatDateTime } from '@utils/index';

interface BudgetDetailContentProps {
  budget: BudgetResponse;
  clientName?: string;
  arquivo?: BudgetFileResponse | null;
}

export function BudgetDetailContent({ budget, clientName, arquivo }: BudgetDetailContentProps) {
  return (
    <>
      <DetailSection title="Proposta">
        <DetailField label="Título" value={budget.titulo} fullWidth />
        <DetailField
          label="Cliente / Lead"
          value={clientName ?? (budget.clienteId ? `#${budget.clienteId}` : '—')}
        />
        <DetailField label="Valor" value={formatCurrency(budget.valor)} />
        <DetailField
          label="Status"
          value={
            <StatusChip
              label={budgetStatusLabels[budget.status]}
              status={budget.status}
            />
          }
        />
        <DetailField label="Validade" value={formatDate(budget.dataValidade)} />
        {arquivo && (
          <DetailField
            label="PDF do orçamento"
            value={
              <Link href={arquivo.downloadUrl} target="_blank" rel="noopener noreferrer">
                {arquivo.fileName}
              </Link>
            }
            fullWidth
          />
        )}
      </DetailSection>

      {budget.descricao && (
        <Box sx={{ mb: 3, p: 2, borderRadius: 2, bgcolor: 'grey.50', border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
            Descrição
          </Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
            {budget.descricao}
          </Typography>
        </Box>
      )}

      <DetailSection title="Registro">
        <DetailField label="Criado em" value={formatDateTime(budget.createdAt)} />
        <DetailField label="Atualizado em" value={formatDateTime(budget.updatedAt)} />
      </DetailSection>
    </>
  );
}
