import { IconButton, Tooltip } from '@mui/material';
import { FilePreviewDialog } from '@components/files/FilePreviewDialog';
import { getFileIcon } from '@components/files/fileUtils';
import type { CashFlowNotaFiscalResponse } from '@app-types/response';
import { stopRowClick } from '@utils/dataGrid';
import { useState } from 'react';

interface CashFlowNotaFiscalCellProps {
  notaFiscal: CashFlowNotaFiscalResponse | null;
}

export function CashFlowNotaFiscalCell({ notaFiscal }: CashFlowNotaFiscalCellProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  if (!notaFiscal) {
    return null;
  }

  const FileIcon = getFileIcon(notaFiscal.mimeType);

  return (
    <>
      <Tooltip title={`Nota fiscal: ${notaFiscal.fileName}`}>
        <IconButton
          size="small"
          className="nota-fiscal-cell"
          aria-label={`Visualizar nota fiscal ${notaFiscal.fileName}`}
          onClick={stopRowClick(() => setPreviewOpen(true))}
        >
          <FileIcon fontSize="small" color="primary" />
        </IconButton>
      </Tooltip>

      <FilePreviewDialog
        open={previewOpen}
        file={notaFiscal}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
}
