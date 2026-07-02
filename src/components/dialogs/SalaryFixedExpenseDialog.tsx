import { Dialog, DialogTitle } from '@mui/material';
import { FixedExpenseForm } from '@components/forms/FixedExpenseForm';
import type { FixedExpenseFormData } from '@components/forms/schemas';
import { OptionalActionDialog } from '@components/dialogs/OptionalActionDialog';
import type { EmployeeResponse } from '@app-types/response';
import { fetchEmployees } from '@store/slices/employee/employeeThunks';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { buildSalaryFixedExpenseDefaults } from '@utils/salaryFixedExpense';
import { useEffect, useMemo, useState } from 'react';

interface SalaryFixedExpenseDialogProps {
  open: boolean;
  employee: EmployeeResponse | null;
  saving?: boolean;
  onSubmit: (data: FixedExpenseFormData) => void;
  onClose: () => void;
}

export function SalaryFixedExpenseDialog({
  open,
  employee,
  saving,
  onSubmit,
  onClose,
}: SalaryFixedExpenseDialogProps) {
  const dispatch = useAppDispatch();
  const { items: employees } = useAppSelector((state) => state.employee);
  const [step, setStep] = useState<'offer' | 'form'>('offer');

  useEffect(() => {
    if (!open) return;
    setStep('offer');
    void dispatch(fetchEmployees());
  }, [open, dispatch]);

  const formDefaults = useMemo(
    () => (employee ? buildSalaryFixedExpenseDefaults(employee) : undefined),
    [employee],
  );

  const employeeOptions = useMemo(() => {
    if (!employee || employees.some((e) => e.id === employee.id)) return employees;
    return [employee, ...employees];
  }, [employees, employee]);

  const handleClose = () => {
    setStep('offer');
    onClose();
  };

  if (!employee || employee.salarioBase == null || employee.salarioBase <= 0) return null;

  if (step === 'offer') {
    return (
      <OptionalActionDialog
        open={open}
        title="Despesa fixa de salário"
        message={`Deseja cadastrar uma despesa fixa de salário vinculada a ${employee.nome}?`}
        confirmLabel="Sim, cadastrar"
        onConfirm={() => setStep('form')}
        onCancel={handleClose}
      />
    );
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Despesa fixa de salário</DialogTitle>
      <FixedExpenseForm
        open
        employees={employeeOptions}
        defaultValues={formDefaults}
        saving={saving}
        onSubmit={onSubmit}
        onClose={handleClose}
      />
    </Dialog>
  );
}
