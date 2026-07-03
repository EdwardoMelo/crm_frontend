import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/auth/authSlice';
import budgetReducer from './slices/budget/budgetSlice';
import cashFlowReducer from './slices/cashflow/cashFlowSlice';
import fixedExpenseReducer from './slices/fixedExpense/fixedExpenseSlice';
import fixedIncomeReducer from './slices/fixedIncome/fixedIncomeSlice';
import installmentReducer from './slices/installment/installmentSlice';
import clientReducer from './slices/client/clientSlice';
import leadReducer from './slices/lead/leadSlice';
import dashboardReducer from './slices/dashboard/dashboardSlice';
import employeeReducer from './slices/employee/employeeSlice';
import impersonationReducer from './slices/impersonation/impersonationSlice';
import layoutReducer from './slices/layout/layoutSlice';
import notificationReducer from './slices/notification/notificationSlice';
import projectReducer from './slices/project/projectSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    impersonation: impersonationReducer,
    client: clientReducer,
    lead: leadReducer,
    employee: employeeReducer,
    budget: budgetReducer,
    project: projectReducer,
    cashflow: cashFlowReducer,
    fixedExpense: fixedExpenseReducer,
    fixedIncome: fixedIncomeReducer,
    installment: installmentReducer,
    dashboard: dashboardReducer,
    layout: layoutReducer,
    notification: notificationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
