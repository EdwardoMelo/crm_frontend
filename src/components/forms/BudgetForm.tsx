import { zodResolver } from '@hookform/resolvers/zod';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { FormSelect, FormTextField } from '@components/forms/fields';
import {
  budgetSchema,
  type BudgetFormData,
  type BudgetScope,
} from '@components/forms/schemas';
import { formatFileSize, getFileIcon } from '@components/files/fileUtils';
import type {
  BudgetFileResponse,
  BudgetResponse,
  ClientResponse,
  LeadResponse,
} from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';
import { useMemo, useRef, useState } from 'react';

export interface BudgetFileAction {
  file?: File;
  remove?: boolean;
}

interface BudgetFormProps {
  scope: BudgetScope;
  clients: ClientResponse[];
  leads: LeadResponse[];
  defaultValues?: Partial<BudgetResponse>;
  existingFile?: BudgetFileResponse | null;
  loading?: boolean;
  onSubmit: (data: BudgetFormData, fileAction?: BudgetFileAction) => void;
  onCancel: () => void;
}

const statusOptions = [
  { value: 'RASCUNHO' as const, label: 'Rascunho' },
  { value: 'ENVIADO' as const, label: 'Enviado' },
  { value: 'APROVADO' as const, label: 'Aprovado' },
  { value: 'REPROVADO' as const, label: 'Reprovado' },
  { value: 'CANCELADO' as const, label: 'Cancelado' },
];

export function BudgetForm({
  scope,
  clients,
  leads,
  defaultValues,
  existingFile,
  loading,
  onSubmit,
  onCancel,
}: BudgetFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [budgetFile, setBudgetFile] = useState<File | null>(null);
  const [removeFile, setRemoveFile] = useState(false);

  const scopedSchema = useMemo(
    () =>
      budgetSchema.superRefine((data, ctx) => {
        if (scope === 'lead' && !data.leadId) {
          ctx.addIssue({ code: 'custom', path: ['leadId'], message: 'Lead é obrigatório' });
        }
        if (scope === 'client' && !data.clienteId) {
          ctx.addIssue({ code: 'custom', path: ['clienteId'], message: 'Cliente é obrigatório' });
        }
      }),
    [scope],
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BudgetFormData>({
    resolver: zodResolver(scopedSchema),
    defaultValues: {
      clienteId: defaultValues?.clienteId ?? undefined,
      leadId: defaultValues?.leadId ?? undefined,
      titulo: defaultValues?.titulo ?? '',
      descricao: defaultValues?.descricao ?? '',
      valor: defaultValues?.valor ?? undefined,
      status: defaultValues?.status ?? 'RASCUNHO',
      dataValidade: defaultValues?.dataValidade?.slice(0, 10) ?? '',
    },
  });

  const activeLeads = useMemo(
    () =>
      leads.filter(
        (lead) => lead.status !== 'CONVERTIDO' || lead.id === defaultValues?.leadId,
      ),
    [leads, defaultValues?.leadId],
  );

  const displayedFile =
    !removeFile && !budgetFile && existingFile
      ? {
          fileName: existingFile.fileName,
          mimeType: existingFile.mimeType,
          sizeBytes: existingFile.sizeBytes,
        }
      : budgetFile
        ? {
            fileName: budgetFile.name,
            mimeType: budgetFile.type,
            sizeBytes: budgetFile.size,
          }
        : null;

  const handleFormSubmit = (data: BudgetFormData) => {
    const fileAction: BudgetFileAction | undefined = budgetFile
      ? { file: budgetFile }
      : removeFile
        ? { remove: true }
        : undefined;
    onSubmit(data, fileAction);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            {scope === 'client' ? (
              <Controller
                name="clienteId"
                control={control}
                render={({ field }) => (
                  <FormSelect
                    label="Cliente"
                    value={field.value}
                    onChange={field.onChange}
                    options={clients.map((c) => ({ value: c.id, label: c.nome }))}
                    error={!!errors.clienteId}
                    helperText={errors.clienteId?.message}
                  />
                )}
              />
            ) : (
              <Controller
                name="leadId"
                control={control}
                render={({ field }) => (
                  <FormSelect
                    label="Lead"
                    value={field.value}
                    onChange={field.onChange}
                    options={activeLeads.map((l) => ({ value: l.id, label: l.nome }))}
                    error={!!errors.leadId}
                    helperText={errors.leadId?.message}
                  />
                )}
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Título"
              {...register('titulo')}
              error={!!errors.titulo}
              helperText={errors.titulo?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Valor"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('valor', { valueAsNumber: true })}
              error={!!errors.valor}
              helperText={errors.valor?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Data de validade" type="date" {...register('dataValidade')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Status"
                  value={field.value}
                  onChange={field.onChange}
                  options={statusOptions}
                />
              )}
            />
          </Grid>
          <Grid size={12}>
            <FormTextField label="Descrição" multiline minRows={3} {...register('descricao')} />
          </Grid>
          <Grid size={12}>
            <Typography variant="subtitle2" gutterBottom>
              PDF do orçamento
            </Typography>
            <Box
              sx={{
                p: 1.5,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
              }}
            >
              {displayedFile ? (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  {(() => {
                    const FileIcon = getFileIcon(displayedFile.mimeType);
                    return <FileIcon color="primary" fontSize="small" />;
                  })()}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" noWrap>
                      {displayedFile.fileName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatFileSize(displayedFile.sizeBytes)}
                      {budgetFile ? ' · novo anexo' : ''}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    color="error"
                    aria-label="Remover PDF do orçamento"
                    onClick={() => {
                      setBudgetFile(null);
                      if (existingFile) {
                        setRemoveFile(true);
                      }
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Anexe o PDF do orçamento para uso em e-mails e na variável{' '}
                  <Typography component="span" variant="body2" sx={{ fontFamily: 'monospace' }}>
                    {'{{orcamento.linkArquivo}}'}
                  </Typography>
                  . Máx. 10 MB.
                </Typography>
              )}
              <Button
                size="small"
                variant="outlined"
                startIcon={<AttachFileIcon />}
                sx={{ mt: displayedFile ? 1.5 : 1 }}
                onClick={() => fileInputRef.current?.click()}
              >
                {displayedFile ? 'Substituir PDF' : 'Anexar PDF'}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept=".pdf,application/pdf"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (!file) return;
                  setBudgetFile(file);
                  setRemoveFile(false);
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" variant="contained" disabled={loading}>
          Salvar
        </Button>
      </DialogActions>
    </form>
  );
}
