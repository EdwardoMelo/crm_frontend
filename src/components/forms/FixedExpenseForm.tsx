import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormCategoryField, FormSelect, FormSwitch, FormTextField, FormVigencyPresetControl } from '@components/forms/fields';
import { fixedExpenseSchema, type FixedExpenseFormData } from '@components/forms/schemas';
import type { FixedExpenseResponse } from '@app-types/response';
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

interface FixedExpenseFormProps {
  open: boolean;
  saving?: boolean;
  employees: { id: number; nome: string }[];
  defaultValues?: Partial<FixedExpenseResponse>;
  onSubmit: (data: FixedExpenseFormData) => void;
  onClose: () => void;
}

export function FixedExpenseForm({
  open,
  saving,
  employees,
  defaultValues,
  onSubmit,
  onClose,
}: FixedExpenseFormProps) {
  const isEdit = Boolean(defaultValues?.id);
  const [vigencyPreset, setVigencyPreset] = useState<VigencyPreset>('1m');

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FixedExpenseFormData>({
    resolver: zodResolver(fixedExpenseSchema),
    defaultValues: {
      description: '',
      amount: 0,
      category: '',
      dueDayOfMonth: 5,
      startsOn: '',
      endsOn: '',
      active: true,
      employeeId: undefined,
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
        employeeId: defaultValues.employeeId ?? undefined,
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
      employeeId: undefined,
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

  const watchedEmployeeId = useWatch({ control, name: 'employeeId' });
  const { tenantCategories } = useCashFlowCategoryOptions('SAIDA');

  const categoryInference = useMemo(
    () => ({
      flowType: 'SAIDA' as const,
      employeeId: watchedEmployeeId,
    }),
    [watchedEmployeeId],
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
              helperText={errors.dueDayOfMonth?.message ?? 'Dia do mês (1–31)'}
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
              name="category"
              control={control}
              render={({ field }) => (
                <FormCategoryField
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  flowType="SAIDA"
                  tenantCategories={tenantCategories}
                  inference={categoryInference}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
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
