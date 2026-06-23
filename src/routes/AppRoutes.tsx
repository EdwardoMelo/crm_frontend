import { MainLayout } from '@layouts/MainLayout/MainLayout';
import { BudgetsPage } from '@pages/Budgets/BudgetsPage';
import { CashFlowPage } from '@pages/CashFlow/CashFlowPage';
import { ClientsPage } from '@pages/Clients/ClientsPage';
import { DashboardPage } from '@pages/Dashboard/DashboardPage';
import { EmployeesPage } from '@pages/Employees/EmployeesPage';
import { LandingPage } from '@pages/Landing/LandingPage';
import { LoginPage } from '@pages/Login/LoginPage';
import { TenantFiscalProfilePage } from '@pages/Profile/TenantFiscalProfilePage';
import { ProjectDetailPage } from '@pages/Projects/ProjectDetailPage';
import { ProjectsPage } from '@pages/Projects/ProjectsPage';
import { SignupPage } from '@pages/Signup/SignupPage';
import {
  AuthInitializer,
  GuestOnlyRoute,
  ProtectedRoute,
  PublicHomeRoute,
} from '@routes/ProtectedRoute';
import { Navigate, Route, Routes } from 'react-router-dom';

export function AppRoutes() {
  return (
    <AuthInitializer>
      <Routes>
        <Route
          path="/"
          element={
            <PublicHomeRoute>
              <LandingPage />
            </PublicHomeRoute>
          }
        />
        <Route
          path="/login"
          element={
            <GuestOnlyRoute>
              <LoginPage />
            </GuestOnlyRoute>
          }
        />
        <Route
          path="/cadastro"
          element={
            <GuestOnlyRoute>
              <SignupPage />
            </GuestOnlyRoute>
          }
        />
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="clientes" element={<ClientsPage />} />
          <Route path="orcamentos" element={<BudgetsPage />} />
          <Route path="projetos" element={<ProjectsPage />} />
          <Route path="projetos/:id" element={<ProjectDetailPage />} />
          <Route path="fluxo-de-caixa" element={<CashFlowPage />} />
          <Route path="funcionarios" element={<EmployeesPage />} />
          <Route path="perfil" element={<TenantFiscalProfilePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthInitializer>
  );
}
