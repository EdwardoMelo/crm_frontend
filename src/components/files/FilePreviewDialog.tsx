import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import {
  AppBar,
  Box,
  CircularProgress,
  Dialog,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Toolbar,
  Typography,
} from '@mui/material';
import type { ProjectFileResponse, CashFlowNotaFiscalResponse } from '@app-types/response';
import { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  isCsvMime,
  isImageMime,
  isPdfMime,
  isXlsxMime,
} from './fileUtils';

export type PreviewableFile = Pick<
  ProjectFileResponse | CashFlowNotaFiscalResponse,
  'fileName' | 'mimeType' | 'downloadUrl'
>;

interface FilePreviewDialogProps {
  file: PreviewableFile | null;
  open: boolean;
  onClose: () => void;
}

type PreviewState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'csv'; rows: string[][] }
  | { status: 'xlsx'; rows: string[][] };

function parseCsv(text: string): string[][] {
  return text
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0)
    .map((line) => line.split(/[,;]\s*/));
}

export function FilePreviewDialog({ file, open, onClose }: FilePreviewDialogProps) {
  const [preview, setPreview] = useState<PreviewState>({ status: 'idle' });

  useEffect(() => {
    if (!open || !file) {
      setPreview({ status: 'idle' });
      return;
    }

    if (isPdfMime(file.mimeType) || isImageMime(file.mimeType)) {
      setPreview({ status: 'idle' });
      return;
    }

    if (!isCsvMime(file.mimeType) && !isXlsxMime(file.mimeType)) {
      setPreview({ status: 'idle' });
      return;
    }

    let cancelled = false;
    setPreview({ status: 'loading' });

    void (async () => {
      try {
        const response = await fetch(file.downloadUrl);
        if (!response.ok) {
          throw new Error('Não foi possível carregar o arquivo.');
        }

        if (isCsvMime(file.mimeType)) {
          const text = await response.text();
          if (!cancelled) {
            setPreview({ status: 'csv', rows: parseCsv(text) });
          }
          return;
        }

        const buffer = await response.arrayBuffer();
        const workbook = XLSX.read(buffer, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const rows = XLSX.utils.sheet_to_json<string[]>(sheet, { header: 1 }) as string[][];
        if (!cancelled) {
          setPreview({ status: 'xlsx', rows });
        }
      } catch (error) {
        if (!cancelled) {
          setPreview({
            status: 'error',
            message: error instanceof Error ? error.message : 'Erro ao carregar preview.',
          });
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [file, open]);

  const renderContent = () => {
    if (!file) return null;

    if (isPdfMime(file.mimeType)) {
      return (
        <Box
          component="iframe"
          src={file.downloadUrl}
          title={file.fileName}
          sx={{ flex: 1, width: '100%', border: 0, bgcolor: 'grey.100' }}
        />
      );
    }

    if (isImageMime(file.mimeType)) {
      return (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 2,
            bgcolor: 'grey.900',
          }}
        >
          <Box
            component="img"
            src={file.downloadUrl}
            alt={file.fileName}
            sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
          />
        </Box>
      );
    }

    if (preview.status === 'loading') {
      return (
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
      );
    }

    if (preview.status === 'error') {
      return (
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
          <Typography color="error">{preview.message}</Typography>
        </Box>
      );
    }

    if (preview.status === 'csv' || preview.status === 'xlsx') {
      const rows = preview.rows;
      const header = rows[0] ?? [];
      const body = rows.slice(1);

      return (
        <TableContainer component={Paper} sx={{ flex: 1, m: 2, borderRadius: 2 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                {header.map((cell, index) => (
                  <TableCell key={`h-${index}`} sx={{ fontWeight: 600 }}>
                    {cell ?? ''}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {body.map((row, rowIndex) => (
                <TableRow key={`r-${rowIndex}`}>
                  {header.map((_, colIndex) => (
                    <TableCell key={`c-${rowIndex}-${colIndex}`}>
                      {row[colIndex] ?? ''}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      );
    }

    return (
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
        <Typography color="text.secondary">Visualização não disponível para este tipo.</Typography>
      </Box>
    );
  };

  return (
    <Dialog fullScreen open={open} onClose={onClose}>
      <AppBar sx={{ position: 'relative' }} color="default" elevation={1}>
        <Toolbar>
          <IconButton edge="start" onClick={onClose} aria-label="fechar">
            <CloseIcon />
          </IconButton>
          <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div" noWrap>
            {file?.fileName ?? 'Visualizar arquivo'}
          </Typography>
          {file && (
            <IconButton
              component="a"
              href={file.downloadUrl}
              download={file.fileName}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="baixar"
            >
              <DownloadIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
      <Box sx={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
        {renderContent()}
      </Box>
    </Dialog>
  );
}
