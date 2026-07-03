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
import {
  FormCategoryField,
  FormSegmentedControl,
  FormSelect,
  FormTextField,
} from '@components/forms/fields';
import { cashFlowSchema, type CashFlowFormData } from '@components/forms/schemas';
import { formatFileSize, getFileIcon } from '@components/files/fileUtils';
import type {
  BudgetResponse,
  CashFlowNotaFiscalResponse,
  CashFlowResponse,
  ClientResponse,
  EmployeeResponse,
  ProjectResponse,
} from '@app-types/response';
import { useCategoryAutoSuggest } from '@hooks/useCategoryAutoSuggest';
import { useCashFlowCategoryOptions } from '@hooks/useCashFlowCategoryOptions';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useMemo, useRef, useState } from 'react';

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
  budgets?: BudgetResponse[];
  defaultValues?: Partial<CashFlowResponse>;
  loading?: boolean;
  onSubmit: (data: CashFlowFormData, invoice?: CashFlowInvoiceAction) => void;
  onCancel: () => void;
}

const typeOptions = [
  { value: 'ENTRADA' as const, label: 'Entrada' },
  { value: 'SAIDA' as const, label: 'Saída' },
];

const statusOptions = [
  { value: 'PENDENTE' as const, label: 'Pendente' },
  { value: 'PAGO' as const, label: 'Pago' },
  { value: 'CANCELADO' as const, label: 'Cancelado' },
];

export function CashFlowForm({
  clients,
  projects,
  employees,
  budgets = [],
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
    setValue,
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
      budgetId: defaultValues?.budgetId ?? undefined,
    },
  });

  const watchedTipo = useWatch({ control, name: 'tipo' });
  const watchedEmployeeId = useWatch({ control, name: 'employeeId' });
  const watchedProjectId = useWatch({ control, name: 'projectId' });
  const watchedClientId = useWatch({ control, name: 'clientId' });

  const { tenantCategories } = useCashFlowCategoryOptions(watchedTipo);

  const categoryInference = useMemo(
    () => ({
      flowType: watchedTipo,
      employeeId: watchedEmployeeId,
      projectId: watchedProjectId,
      clientId: watchedClientId,
    }),
    [watchedTipo, watchedEmployeeId, watchedProjectId, watchedClientId],
  );

  useCategoryAutoSuggest(control, setValue, 'categoria', categoryInference);

  return (
    <form
      onSubmit={handleSubmit((data) =>
        onSubmit(
          data,
          invoiceFile
            ? { file: invoiceFile }
            : removeInvoice && defaultValues?.notaFiscal
              ? { remove: true }
              : undefined,
        ),
      )}
    >
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2.5}>
          <Grid size={12}>
            <FormTextField
              label="Descrição"
              {...register('descricao')}
              error={!!errors.descricao}
              helperText={errors.descricao?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <FormTextField
              label="Valor"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('valor', { valueAsNumber: true })}
              error={!!errors.valor}
              helperText={errors.valor?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="tipo"
              control={control}
              render={({ field }) => (
                <FormSegmentedControl
                  label="Tipo"
                  value={field.value}
                  onChange={field.onChange}
                  options={typeOptions}
                  error={!!errors.tipo}
                  helperText={errors.tipo?.message}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <FormSegmentedControl
                  label="Status"
                  value={field.value}
                  onChange={field.onChange}
                  options={statusOptions}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Data de competência"
              type="date"
              {...register('dataCompetencia')}
              error={!!errors.dataCompetencia}
              helperText={errors.dataCompetencia?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Data pagamento"
              type="date"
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
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              name="categoria"
              control={control}
              render={({ field }) => (
                <FormCategoryField
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  flowType={watchedTipo}
                  tenantCategories={tenantCategories}
                  inference={categoryInference}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="projectId"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Projeto"
                  value={field.value}
                  onChange={field.onChange}
                  emptyOption="Nenhum"
                  options={projects.map((p) => ({ value: p.id, label: p.titulo }))}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="clientId"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Cliente"
                  value={field.value}
                  onChange={field.onChange}
                  emptyOption="Nenhum"
                  options={clients.map((c) => ({ value: c.id, label: c.nome }))}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name="employeeId"
              control={control}
              render={({ field }) => (
                <FormSelect
                  label="Funcionário"
                  value={field.value}
                  onChange={field.onChange}
                  emptyOption="Nenhum"
                  options={employees.map((e) => ({ value: e.id, label: e.nome }))}
                />
              )}
            />
          </Grid>
          {budgets.length > 0 && (
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name="budgetId"
                control={control}
                render={({ field }) => (
                  <FormSelect
                    label="Orçamento"
                    value={field.value}
                    onChange={field.onChange}
                    emptyOption="Nenhum"
                    options={budgets.map((b) => ({ value: b.id, label: b.titulo }))}
                  />
                )}
              />
            </Grid>
          )}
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
