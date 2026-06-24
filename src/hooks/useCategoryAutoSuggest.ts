import { useEffect } from 'react';
import type { Control, FieldPath, FieldValues, UseFormSetValue } from 'react-hook-form';
import { useWatch } from 'react-hook-form';
import {
  type CategoryInferenceContext,
  inferSuggestedCategory,
} from '@utils/cashFlowCategories';

export function useCategoryAutoSuggest<T extends FieldValues>(
  control: Control<T>,
  setValue: UseFormSetValue<T>,
  fieldName: FieldPath<T>,
  inference: CategoryInferenceContext,
): void {
  const currentCategory = useWatch({ control, name: fieldName });

  useEffect(() => {
    const trimmed = String(currentCategory ?? '').trim();
    if (trimmed) return;

    const inferred = inferSuggestedCategory(inference);
    if (!inferred) return;

    setValue(fieldName, inferred as T[FieldPath<T>], { shouldDirty: true });
  }, [
    currentCategory,
    fieldName,
    inference.clientId,
    inference.employeeId,
    inference.flowType,
    inference.projectId,
    setValue,
  ]);
}
