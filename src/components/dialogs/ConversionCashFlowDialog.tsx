import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Typography,
} from '@mui/material';
import { CashFlowForm, type CashFlowInvoiceAction } from '@components/forms/CashFlowForm';
import type { CashFlowFormData } from '@components/forms/schemas';
import { FormSegmentedControl, FormTextField } from '@components/forms/fields';
import { OptionalActionDialog } from '@components/dialogs/OptionalActionDialog';
import type { ProjectResponse } from '@app-types/response';
import { fetchClients } from '@store/slices/client/clientThunks';
import { fetchEmployees } from '@store/slices/employee/employeeThunks';
import { fetchProjects } from '@store/slices/project/projectThunks';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import {
  buildConversionCashFlowDefaults,
  defaultSinalAmount,
  type ConversionMovementPreset,
} from '@utils/conversionCashFlow';
import { useEffect, useMemo, useState } from 'react';

const presetOptions: { value: ConversionMovementPreset; label: string }[] = [
  { value: 'entrada', label: 'Entrada (total)' },
  { value: 'pagamento', label: 'Pagamento (total)' },
  { value: 'sinal', label: 'Sinal' },
];

interface ConversionCashFlowDialogProps {
  open: boolean;
  project: ProjectResponse | null;
  saving?: boolean;
  onSubmit: (data: CashFlowFormData, invoice?: CashFlowInvoiceAction) => void;
  onClose: () => void;
}

export function ConversionCashFlowDialog({
  open,
  project,
  saving,
  onSubmit,
  onClose,
}: ConversionCashFlowDialogProps) {
  const dispatch = useAppDispatch();
  const { items: clients } = useAppSelector((state) => state.client);
  const { items: projects } = useAppSelector((state) => state.project);
  const { items: employees } = useAppSelector((state) => state.employee);

  const [step, setStep] = useState<'offer' | 'form'>('offer');
  const [preset, setPreset] = useState<ConversionMovementPreset>('entrada');
  const [sinalAmount, setSinalAmount] = useState<number | ''>('');

  useEffect(() => {
    if (!open) return;
    setStep('offer');
    setPreset('entrada');
    setSinalAmount('');
    void dispatch(fetchClients());
    void dispatch(fetchProjects());
    void dispatch(fetchEmployees());
  }, [open, dispatch]);

  useEffect(() => {
    if (!project || preset !== 'sinal') return;
    setSinalAmount(defaultSinalAmount(project.valorTotal));
  }, [project, preset]);

  const formDefaults = useMemo(() => {
    if (!project) return undefined;
    const sinalValor =
      preset === 'sinal' && sinalAmount !== '' && !Number.isNaN(Number(sinalAmount))
        ? Number(sinalAmount)
        : undefined;
    return buildConversionCashFlowDefaults(project, preset, sinalValor);
  }, [project, preset, sinalAmount]);

  const handleClose = () => {
    setStep('offer');
    onClose();
  };

  if (!project) return null;

  if (step === 'offer') {
    return (
      <OptionalActionDialog
        open={open}
        title="Movimentação da conversão"
        message={`O projeto "${project.titulo}" foi criado. Deseja registrar uma movimentação financeira vinculada à conversão?`}
        confirmLabel="Sim, criar"
        onConfirm={() => setStep('form')}
        onCancel={handleClose}
      />
    );
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Movimentação da conversão</DialogTitle>
      <Box sx={{ px: 3, pb: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Escolha o tipo de lançamento e ajuste os dados antes de salvar. Este passo é opcional.
        </Typography>
      </Box>
      <DialogContent sx={{ pt: 1, pb: 0 }}>
        <Grid container spacing={2.5} sx={{ mb: 1 }}>
          <Grid size={12}>
            <FormSegmentedControl
              label="Tipo de movimentação"
              value={preset}
              onChange={setPreset}
              options={presetOptions}
            />
          </Grid>
          {preset === 'sinal' && (
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormTextField
                label="Valor do sinal"
                type="number"
                inputProps={{ step: '0.01', min: 0 }}
                value={sinalAmount}
                onChange={(e) => {
                  const raw = e.target.value;
                  setSinalAmount(raw === '' ? '' : Number(raw));
                }}
                helperText={`Total do projeto: ${project.valorTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`}
              />
            </Grid>
          )}
        </Grid>
      </DialogContent>
      <CashFlowForm
        key={`${project.id}-${preset}-${sinalAmount}`}
        clients={clients}
        projects={projects}
        employees={employees}
        defaultValues={formDefaults}
        loading={saving}
        onSubmit={onSubmit}
        onCancel={handleClose}
      />
    </Dialog>
  );
}
