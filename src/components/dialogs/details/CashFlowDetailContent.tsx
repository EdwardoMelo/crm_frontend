import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Button, Stack } from '@mui/material';
import { DetailField } from '@components/dialogs/DetailField';
import { DetailSection } from '@components/dialogs/DetailSection';
import { StatusChip } from '@components/common/StatusChip';
import { FilePreviewDialog } from '@components/files/FilePreviewDialog';
import { canPreview, formatFileSize, getFileIcon } from '@components/files/fileUtils';
import type { CashFlowResponse } from '@app-types/response';
import { CashFlowTypeChip } from '@components/cashflow/CashFlowTypeChip';
import { cashFlowStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate, formatDateTime } from '@utils/index';
import { useState } from 'react';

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
  const [previewOpen, setPreviewOpen] = useState(false);
  const notaFiscal = cashFlow.notaFiscal;
  const NotaFiscalIcon = notaFiscal ? getFileIcon(notaFiscal.mimeType) : null;

  return (
    <>
      <DetailSection title="Movimentação">
        <DetailField label="Descrição" value={cashFlow.descricao} fullWidth />
        <DetailField label="Valor" value={formatCurrency(cashFlow.valor)} />
        <DetailField
          label="Tipo"
          value={
            <CashFlowTypeChip type={cashFlow.tipo} />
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

      <DetailSection title="Nota fiscal">
        {notaFiscal ? (
          <DetailField
            label="Anexo"
            value={
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                {NotaFiscalIcon && <NotaFiscalIcon color="primary" fontSize="small" />}
                <span>
                  {notaFiscal.fileName} ({formatFileSize(notaFiscal.sizeBytes)})
                </span>
                {canPreview(notaFiscal.mimeType) && (
                  <Button
                    size="small"
                    startIcon={<VisibilityIcon />}
                    onClick={() => setPreviewOpen(true)}
                  >
                    Visualizar
                  </Button>
                )}
                <Button
                  size="small"
                  startIcon={<DownloadIcon />}
                  component="a"
                  href={notaFiscal.downloadUrl}
                  download={notaFiscal.fileName}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Baixar
                </Button>
              </Stack>
            }
            fullWidth
          />
        ) : (
          <DetailField label="Anexo" value="Nenhuma nota fiscal anexada" fullWidth />
        )}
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

      <FilePreviewDialog
        open={previewOpen}
        file={notaFiscal}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
}
