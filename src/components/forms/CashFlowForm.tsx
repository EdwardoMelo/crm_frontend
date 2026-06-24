import { zodResolver } from '@hookform/resolvers/zod';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { cashFlowSchema, type CashFlowFormData } from '@components/forms/schemas';
import { formatFileSize, getFileIcon } from '@components/files/fileUtils';
import type {
  CashFlowNotaFiscalResponse,
  CashFlowResponse,
  ClientResponse,
  EmployeeResponse,
  ProjectResponse,
} from '@app-types/response';
import { Controller, useForm } from 'react-hook-form';
import { useRef, useState } from 'react';

export interface CashFlowInvoiceAction {
  file?: File;
  remove?: boolean;
}

function todayLocalDate(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

interface CashFlowFormProps {
  clients: ClientResponse[];
  projects: ProjectResponse[];
  employees: EmployeeResponse[];
  defaultValues?: Partial<CashFlowResponse>;
  loading?: boolean;
  onSubmit: (data: CashFlowFormData, invoice?: CashFlowInvoiceAction) => void;
  onCancel: () => void;
}

export function CashFlowForm({
  clients,
  projects,
  employees,
  defaultValues,
  loading,
  onSubmit,
  onCancel,
}: CashFlowFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [removeInvoice, setRemoveInvoice] = useState(false);

  const existingInvoice: CashFlowNotaFiscalResponse | null =
    !removeInvoice && !invoiceFile ? (defaultValues?.notaFiscal ?? null) : null;

  const displayedInvoice = invoiceFile
    ? { fileName: invoiceFile.name, mimeType: invoiceFile.type, sizeBytes: invoiceFile.size }
    : existingInvoice;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CashFlowFormData>({
    resolver: zodResolver(cashFlowSchema),
    defaultValues: {
      descricao: defaultValues?.descricao ?? '',
      valor: defaultValues?.valor ?? undefined,
      tipo: defaultValues?.tipo ?? 'ENTRADA',
      status: defaultValues?.status ?? 'PENDENTE',
      dataCompetencia: defaultValues?.dataCompetencia?.slice(0, 10) ?? todayLocalDate(),
      dataPagamento: defaultValues?.dataPagamento?.slice(0, 10) ?? todayLocalDate(),
      categoria: defaultValues?.categoria ?? '',
      projectId: defaultValues?.projectId ?? undefined,
      clientId: defaultValues?.clientId ?? undefined,
      employeeId: defaultValues?.employeeId ?? undefined,
    },
  });

  return (
    <form
      onSubmit={handleSubmit((data) =>
        onSubmit(
          {
            ...data,
            dataCompetencia: data.dataPagamento || data.dataCompetencia,
          },
          invoiceFile
            ? { file: invoiceFile }
            : removeInvoice && defaultValues?.notaFiscal
              ? { remove: true }
              : undefined,
        ),
      )}
    >
      <DialogContent>
        <Grid container spacing={2}>
          <Grid size={12}>
            <TextField
              label="Descrição"
              fullWidth
              {...register('descricao')}
              error={!!errors.descricao}
              helperText={errors.descricao?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Valor"
              type="number"
              fullWidth
              slotProps={{ htmlInput: { step: '0.01', min: 0 } }}
              {...register('valor', { valueAsNumber: true })}
              error={!!errors.valor}
              helperText={errors.valor?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth error={!!errors.tipo}>
              <InputLabel>Tipo</InputLabel>
              <Controller
                name="tipo"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Tipo">
                    <MenuItem value="ENTRADA">Entrada</MenuItem>
                    <MenuItem value="SAIDA">Saída</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Status">
                    <MenuItem value="PENDENTE">Pendente</MenuItem>
                    <MenuItem value="PAGO">Pago</MenuItem>
                    <MenuItem value="CANCELADO">Cancelado</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <input type="hidden" {...register('dataCompetencia')} />
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Data pagamento"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              {...register('dataPagamento')}
            />
          </Grid>
          <Grid size={12}>
            <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.06em' }}>
              Nota fiscal
            </Typography>
            <Box
              sx={{
                mt: 1,
                p: 1.5,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
              }}
            >
              {displayedInvoice ? (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  {(() => {
                    const FileIcon = getFileIcon(displayedInvoice.mimeType);
                    return <FileIcon color="primary" fontSize="small" />;
                  })()}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" noWrap>
                      {displayedInvoice.fileName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatFileSize(displayedInvoice.sizeBytes)}
                      {invoiceFile ? ' · novo anexo' : ''}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    color="error"
                    aria-label="Remover nota fiscal"
                    onClick={() => {
                      setInvoiceFile(null);
                      if (defaultValues?.notaFiscal) {
                        setRemoveInvoice(true);
                      }
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Anexe a nota fiscal em PDF ou imagem (JPEG, PNG, WebP). Máx. 10 MB.
                </Typography>
              )}
              <Button
                size="small"
                variant="outlined"
                startIcon={<AttachFileIcon />}
                sx={{ mt: displayedInvoice ? 1.5 : 1 }}
                onClick={() => fileInputRef.current?.click()}
              >
                {displayedInvoice ? 'Substituir arquivo' : 'Anexar nota fiscal'}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept=".pdf,application/pdf,image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (!file) return;
                  setInvoiceFile(file);
                  setRemoveInvoice(false);
                }}
              />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField label="Categoria" fullWidth {...register('categoria')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Projeto</InputLabel>
              <Controller
                name="projectId"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    label="Projeto"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const raw = String(e.target.value);
                      field.onChange(raw === '' ? undefined : Number(raw));
                    }}
                  >
                    <MenuItem value="">Nenhum</MenuItem>
                    {projects.map((p) => (
                      <MenuItem key={p.id} value={p.id}>
                        {p.titulo}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Cliente</InputLabel>
              <Controller
                name="clientId"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    label="Cliente"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const raw = String(e.target.value);
                      field.onChange(raw === '' ? undefined : Number(raw));
                    }}
                  >
                    <MenuItem value="">Nenhum</MenuItem>
                    {clients.map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.nome}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Funcionário</InputLabel>
              <Controller
                name="employeeId"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    label="Funcionário"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const raw = String(e.target.value);
                      field.onChange(raw === '' ? undefined : Number(raw));
                    }}
                  >
                    <MenuItem value="">Nenhum</MenuItem>
                    {employees.map((e) => (
                      <MenuItem key={e.id} value={e.id}>
                        {e.nome}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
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
