import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormCategoryField, FormSelect, FormSwitch, FormTextField, FormVigencyPresetControl } from '@components/forms/fields';
import { fixedIncomeSchema, type FixedIncomeFormData } from '@components/forms/schemas';
import type { FixedIncomeResponse } from '@app-types/response';
import { useCategoryAutoSuggest } from '@hooks/useCategoryAutoSuggest';
import { useCashFlowCategoryOptions } from '@hooks/useCashFlowCategoryOptions';
import {
  computeEndsOnFromPreset,
  inferPresetFromRange,
  todayLocalDateString,
  type VigencyPreset,
} from '@utils/vigencyPresets';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface FixedIncomeFormProps {
  open: boolean;
  saving?: boolean;
  clients: { id: number; nome: string }[];
  projects: { id: number; titulo: string }[];
  defaultValues?: Partial<FixedIncomeResponse>;
  onSubmit: (data: FixedIncomeFormData) => void;
  onClose: () => void;
}

export function FixedIncomeForm({
  open,
  saving,
  clients,
  projects,
  defaultValues,
  onSubmit,
  onClose,
}: FixedIncomeFormProps) {
  const isEdit = Boolean(defaultValues?.id);
  const [vigencyPreset, setVigencyPreset] = useState<VigencyPreset>('1m');

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FixedIncomeFormData>({
    resolver: zodResolver(fixedIncomeSchema),
    defaultValues: {
      description: '',
      amount: 0,
      category: '',
      dueDayOfMonth: 5,
      startsOn: '',
      endsOn: '',
      active: true,
      clientId: undefined,
      projectId: undefined,
    },
  });

  useEffect(() => {
    if (!open) return;

    if (isEdit && defaultValues) {
      const startsOn = defaultValues.startsOn?.slice(0, 10) ?? '';
      const endsOn = defaultValues.endsOn?.slice(0, 10) ?? '';
      reset({
        description: defaultValues.description ?? '',
        amount: defaultValues.amount ?? 0,
        category: defaultValues.category ?? '',
        dueDayOfMonth: defaultValues.dueDayOfMonth ?? 5,
        startsOn,
        endsOn,
        active: defaultValues.active ?? true,
        clientId: defaultValues.clientId ?? undefined,
        projectId: defaultValues.projectId ?? undefined,
      });
      setVigencyPreset(inferPresetFromRange(startsOn, endsOn));
      return;
    }

    const today = todayLocalDateString();
    reset({
      description: '',
      amount: 0,
      category: '',
      dueDayOfMonth: 5,
      startsOn: today,
      endsOn: computeEndsOnFromPreset(today, '1m'),
      active: true,
      clientId: undefined,
      projectId: undefined,
    });
    setVigencyPreset('1m');
  }, [open, defaultValues, reset, isEdit]);

  const watchedStartsOn = useWatch({ control, name: 'startsOn' });
  const watchedEndsOn = useWatch({ control, name: 'endsOn' });

  const handleVigencyPresetChange = useCallback(
    (preset: VigencyPreset) => {
      setVigencyPreset(preset);
      if (preset === 'custom') return;

      const today = todayLocalDateString();
      setValue('startsOn', today, { shouldValidate: true });
      setValue('endsOn', computeEndsOnFromPreset(today, preset), { shouldValidate: true });
    },
    [setValue],
  );

  const watchedClientId = useWatch({ control, name: 'clientId' });
  const watchedProjectId = useWatch({ control, name: 'projectId' });
  const { tenantCategories } = useCashFlowCategoryOptions('ENTRADA');

  const categoryInference = useMemo(
    () => ({
      flowType: 'ENTRADA' as const,
      clientId: watchedClientId,
      projectId: watchedProjectId,
    }),
    [watchedClientId, watchedProjectId],
  );

  useCategoryAutoSuggest(control, setValue, 'category', categoryInference);

  if (!open) return null;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2.5}>
          <Grid size={12}>
            <FormTextField
              label="Descrição"
              {...register('description')}
              error={!!errors.description}
              helperText={errors.description?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Valor mensal"
              type="number"
              inputProps={{ step: '0.01', min: 0 }}
              {...register('amount', { valueAsNumber: true })}
              error={!!errors.amount}
              helperText={errors.amount?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Dia de vencimento"
              type="number"
              inputProps={{ min: 1, max: 31 }}
              {...register('dueDayOfMonth', { valueAsNumber: true })}
              error={!!errors.dueDayOfMonth}
              helperText={errors.dueDayOfMonth?.message}
            />
          </Grid>
          <Grid size={12}>
            <FormVigencyPresetControl
              preset={vigencyPreset}
              onPresetChange={handleVigencyPresetChange}
              startsOn={watchedStartsOn ?? ''}
              endsOn={watchedEndsOn ?? ''}
              onStartsOnChange={(value) => setValue('startsOn', value, { shouldValidate: true })}
              onEndsOnChange={(value) => setValue('endsOn', value, { shouldValidate: true })}
              startsOnError={errors.startsOn?.message}
              endsOnError={errors.endsOn?.message}
              readOnly={isEdit}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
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
          <Grid size={{ xs: 12, sm: 6 }}>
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
          <Grid size={12}>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <FormCategoryField
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  flowType="ENTRADA"
                  tenantCategories={tenantCategories}
                  inference={categoryInference}
                />
              )}
            />
          </Grid>
          <Grid size={12}>
            <Controller
              name="active"
              control={control}
              render={({ field }) => (
                <FormSwitch
                  label="Ativo"
                  checked={field.value ?? true}
                  onChange={field.onChange}
                />
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={saving}>
          Salvar
        </Button>
      </DialogActions>
    </form>
  );
}
