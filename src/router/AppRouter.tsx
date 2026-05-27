import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { NotificationProvider } from '../context/NotificationContext';
import { ProtectedRoute } from './ProtectedRoute';
import { AppShell } from '../components/layout/AppShell';

// Auth pages
import { LoginPage }           from '../pages/auth/LoginPage';
import { ForgotPasswordPage }  from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage }   from '../pages/auth/ResetPasswordPage';
import { ChangePasswordPage }  from '../pages/auth/ChangePasswordPage';

// Admin pages
import { EmployeesPage }       from '../pages/admin/EmployeesPage';
import { RequirementsPage as AdminReqPage } from '../pages/admin/RequirementsPage';
import { AllocationPage }      from '../pages/admin/AllocationPage';
import { ProposalsPage as AdminProposalsPage } from '../pages/admin/ProposalsPage';
import { TrainingPage as AdminTrainingPage }   from '../pages/admin/TrainingPage';
import { ApprovalsPage }       from '../pages/admin/ApprovalsPage';
import { RemindersPage }       from '../pages/admin/RemindersPage';
import { AdminProfilePage }    from '../pages/admin/AdminProfilePage';

// Employee pages
import { MyProfilePage }       from '../pages/employee/MyProfilePage';
import { PendingRequestsPage } from '../pages/employee/PendingRequestsPage';
import { AllocationsPage as EmpAllocPage }  from '../pages/employee/AllocationsPage';
import { ProposalsPage as EmpProposalsPage } from '../pages/employee/ProposalsPage';
import { TrainingPage as EmpTrainingPage }  from '../pages/employee/TrainingPage';

// Leader pages
import { DashboardPage }       from '../pages/leader/DashboardPage';
import { ResourceListPage }    from '../pages/leader/ResourceListPage';
import { TrainingPage as LeaderTrainingPage }    from '../pages/leader/TrainingPage';
import { RequirementsPage as LeaderReqPage }     from '../pages/leader/RequirementsPage';
import { ProposalAllocationPage }                from '../pages/leader/ProposalAllocationPage';

// Super Admin pages
import { SuperAdminDashboard } from '../pages/superadmin/SuperAdminDashboard';

function RootRedirect() {
  const { isAuthenticated, role, isLoading } = useAuth();
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
  switch (role) {
    case 'admin':       return <Navigate to="/admin/employees"    replace />;
    case 'employee':    return <Navigate to="/employee/profile"   replace />;
    case 'leader':      return <Navigate to="/leader/dashboard"   replace />;
    case 'super_admin': return <Navigate to="/super-admin/dashboard" replace />;
    default:            return <Navigate to="/auth/login"         replace />;
  }
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            {/* Root */}
            <Route path="/" element={<RootRedirect />} />

            {/* Auth (public) */}
            <Route path="/auth/login"            element={<LoginPage />} />
            <Route path="/auth/forgot-password"  element={<ForgotPasswordPage />} />
            <Route path="/auth/reset-password"   element={<ResetPasswordPage />} />
            <Route path="/auth/change-password"  element={
              <ProtectedRoute>
                <ChangePasswordPage />
              </ProtectedRoute>
            } />

            {/* ── Admin ── */}
            <Route element={<ProtectedRoute allowedRoles={['admin', 'super_admin']}><AppShell /></ProtectedRoute>}>
              <Route path="/admin/employees"    element={<EmployeesPage />} />
              <Route path="/admin/requirements" element={<AdminReqPage />} />
              <Route path="/admin/allocations"  element={<AllocationPage />} />
              <Route path="/admin/proposals"    element={<AdminProposalsPage />} />
              <Route path="/admin/training"     element={<AdminTrainingPage />} />
              <Route path="/admin/approvals"    element={<ApprovalsPage />} />
              <Route path="/admin/reminders"    element={<RemindersPage />} />
              <Route path="/admin/profile"      element={<AdminProfilePage />} />
            </Route>

            {/* ── Employee ── */}
            <Route element={<ProtectedRoute allowedRoles={['employee']}><AppShell /></ProtectedRoute>}>
              <Route path="/employee/profile"     element={<MyProfilePage />} />
              <Route path="/employee/requests"    element={<PendingRequestsPage />} />
              <Route path="/employee/allocations" element={<EmpAllocPage />} />
              <Route path="/employee/proposals"   element={<EmpProposalsPage />} />
              <Route path="/employee/training"    element={<EmpTrainingPage />} />
            </Route>

            {/* ── Leader ── */}
            <Route element={<ProtectedRoute allowedRoles={['leader']}><AppShell /></ProtectedRoute>}>
              <Route path="/leader/dashboard"    element={<DashboardPage />} />
              <Route path="/leader/resources"    element={<ResourceListPage />} />
              <Route path="/leader/training"     element={<LeaderTrainingPage />} />
              <Route path="/leader/requirements" element={<LeaderReqPage />} />
              <Route path="/leader/proposals"    element={<ProposalAllocationPage />} />
              <Route path="/leader/profile"      element={<AdminProfilePage />} />
            </Route>

            {/* ── Super Admin ── */}
            <Route element={<ProtectedRoute allowedRoles={['super_admin']}><AppShell /></ProtectedRoute>}>
              <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />
              <Route path="/super-admin/users"     element={<SuperAdminDashboard />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
