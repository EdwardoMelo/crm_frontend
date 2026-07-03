import { AdminLayout } from '@layouts/AdminLayout/AdminLayout';
import { MainLayout } from '@layouts/MainLayout/MainLayout';
import { AdminDashboardPage } from '@pages/Admin/AdminDashboardPage';
import { AdminTenantsPage } from '@pages/Admin/AdminTenantsPage';
import { BudgetsPage } from '@pages/Budgets/BudgetsPage';
import { CashFlowPage } from '@pages/CashFlow/CashFlowPage';
import { FixedExpensesPage } from '@pages/CashFlow/FixedExpensesPage';
import { FixedIncomesPage } from '@pages/CashFlow/FixedIncomesPage';
import { InstallmentsPage } from '@pages/CashFlow/InstallmentsPage';
import { ClientsPage } from '@pages/Clients/ClientsPage';
import { LeadsPage } from '@pages/Leads/LeadsPage';
import { DashboardPage } from '@pages/Dashboard/DashboardPage';
import { EmployeesPage } from '@pages/Employees/EmployeesPage';
import { LandingPage } from '@pages/Landing/LandingPage';
import { LoginPage } from '@pages/Login/LoginPage';
import { TenantFiscalProfilePage } from '@pages/Profile/TenantFiscalProfilePage';
import { EmailTemplateEditorPage } from '@pages/Profile/EmailTemplateEditorPage';
import { EmailTemplatesPage } from '@pages/Profile/EmailTemplatesPage';
import { ProjectDetailPage } from '@pages/Projects/ProjectDetailPage';
import { ProjectsPage } from '@pages/Projects/ProjectsPage';
import { SignupPage } from '@pages/Signup/SignupPage';
import {
  AuthInitializer,
  GuestOnlyRoute,
  ProtectedRoute,
  PublicHomeRoute,
  SystemAdminRoute,
  TenantAppRoute,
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
              <SystemAdminRoute>
                <AdminLayout />
              </SystemAdminRoute>
            </ProtectedRoute>
          }
        >
          <Route path="admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="admin/tenants" element={<AdminTenantsPage />} />
        </Route>
        <Route
          element={
            <ProtectedRoute>
              <TenantAppRoute>
                <MainLayout />
              </TenantAppRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="leads" element={<LeadsPage />} />
          <Route path="clientes" element={<ClientsPage />} />
          <Route path="orcamentos" element={<BudgetsPage />} />
          <Route path="projetos" element={<ProjectsPage />} />
          <Route path="projetos/:id" element={<ProjectDetailPage />} />
          <Route path="fluxo-de-caixa" element={<CashFlowPage />} />
          <Route path="fluxo-de-caixa/despesas-fixas" element={<FixedExpensesPage />} />
          <Route path="fluxo-de-caixa/ganhos-fixos" element={<FixedIncomesPage />} />
          <Route path="fluxo-de-caixa/parcelamentos" element={<InstallmentsPage />} />
          <Route path="funcionarios" element={<EmployeesPage />} />
          <Route path="perfil" element={<TenantFiscalProfilePage />} />
          <Route path="perfil/templates-email" element={<EmailTemplatesPage />} />
          <Route path="perfil/templates-email/novo" element={<EmailTemplateEditorPage />} />
          <Route path="perfil/templates-email/:id/editar" element={<EmailTemplateEditorPage />} />
          <Route path="perfil/templates-email/:id" element={<EmailTemplateEditorPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthInitializer>
  );
}
