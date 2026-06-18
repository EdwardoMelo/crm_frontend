import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import { ConfirmDialog } from '@components/dialogs/ConfirmDialog';
import { ProjectFileService } from '@services/ProjectFileService';
import type { ProjectFileResponse } from '@app-types/response';
import { formatDateTime } from '@utils/index';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FilePreviewDialog } from './FilePreviewDialog';
import { canPreview, formatFileSize, getFileIcon } from './fileUtils';

interface ProjectFilesSectionProps {
  projectId: number;
}

export function ProjectFilesSection({ projectId }: ProjectFilesSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<ProjectFileResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<ProjectFileResponse | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProjectFileResponse | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadFiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ProjectFileService.list(projectId);
      setFiles(data);
    } catch {
      setError('Não foi possível carregar os arquivos do projeto.');
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    void loadFiles();
  }, [loadFiles]);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const created = await ProjectFileService.upload(projectId, file);
      setFiles((prev) => [created, ...prev]);
    } catch {
      setError('Falha ao enviar o arquivo. Verifique o tipo e o tamanho (máx. 10 MB).');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await ProjectFileService.delete(projectId, deleteTarget.id);
      setFiles((prev) => prev.filter((f) => f.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch {
      setError('Não foi possível excluir o arquivo.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Stack
        direction="row"
        spacing={1}
        sx={{ mb: 1.5, alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.06em' }}>
          Arquivos
        </Typography>
        <Button
          size="small"
          variant="outlined"
          startIcon={uploading ? <CircularProgress size={16} /> : <CloudUploadIcon />}
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          Anexar
        </Button>
        <input
          ref={inputRef}
          type="file"
          hidden
          accept=".pdf,.csv,.xlsx,image/jpeg,image/png,image/webp,image/gif"
          onChange={(e) => void handleUpload(e)}
        />
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          bgcolor: 'background.paper',
          overflow: 'hidden',
        }}
      >
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={28} />
          </Box>
        ) : files.length === 0 ? (
          <Box sx={{ py: 4, px: 2, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Nenhum arquivo anexado a este projeto.
            </Typography>
          </Box>
        ) : (
          <List disablePadding>
            {files.map((file, index) => {
              const FileIcon = getFileIcon(file.mimeType);
              return (
                <ListItem
                  key={file.id}
                  divider={index < files.length - 1}
                  secondaryAction={
                    <Stack direction="row" spacing={0.5}>
                      {canPreview(file.mimeType) && (
                        <Tooltip title="Visualizar">
                          <IconButton
                            edge="end"
                            size="small"
                            onClick={() => setPreviewFile(file)}
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                      <Tooltip title="Baixar">
                        <IconButton
                          edge="end"
                          size="small"
                          component="a"
                          href={file.downloadUrl}
                          download={file.fileName}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <DownloadIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Excluir">
                        <IconButton
                          edge="end"
                          size="small"
                          color="error"
                          onClick={() => setDeleteTarget(file)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  }
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <FileIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={file.fileName}
                    secondary={`${formatFileSize(file.sizeBytes)} · ${formatDateTime(file.createdAt)}`}
                    slotProps={{
                      primary: { noWrap: true, sx: { maxWidth: { xs: 160, sm: 360 } } },
                    }}
                  />
                </ListItem>
              );
            })}
          </List>
        )}
      </Box>

      <FilePreviewDialog
        open={!!previewFile}
        file={previewFile}
        onClose={() => setPreviewFile(null)}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Excluir arquivo"
        message={`Deseja excluir "${deleteTarget?.fileName}"? Esta ação não pode ser desfeita.`}
        confirmLabel="Excluir"
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </Box>
  );
}
