/* =============================================================
   ACTIVEOPS — Shared TypeScript Types & Interfaces
   ============================================================= */

export type Role = 'super_admin' | 'admin' | 'employee' | 'leader';

export interface User {
  id: string;
  name: string;
  email: string;
  portalId: string;
  role: Role;
  avatarUrl?: string;
  department?: string;
  designation?: string;
  phone?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: User;
}

export interface Employee {
  id: string;
  portalId: string;
  name: string;
  email: string;
  phone?: string;
  department: string;
  designation: string;
  skills: string[];
  status: 'active' | 'bench' | 'exited';
  joiningDate: string;
  exitDate?: string;
  manager?: string;
}

export interface Requirement {
  id: string;
  rrId: string;
  account: string;
  position: string;
  techStack: string[];
  openDate: string;
  closingDate?: string;
  status: 'open' | 'filled' | 'cancelled' | 'in_progress';
  priority: 'high' | 'medium' | 'low';
  description?: string;
}

export interface Allocation {
  id: string;
  employeeId: string;
  employeeName: string;
  projectName: string;
  account: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'upcoming';
  allocationPercentage: number;
}

export interface Proposal {
  id: string;
  employeeId: string;
  employeeName: string;
  requirementId: string;
  position: string;
  account: string;
  submittedDate: string;
  status: 'submitted' | 'screening' | 'interview' | 'offered' | 'joined' | 'rejected' | 'withdrawn';
  notes?: string;
  feedback?: string;
}

export interface Training {
  id: string;
  employeeId: string;
  employeeName?: string;
  name: string;
  issuer: string;
  completedDate: string;
  expiryDate?: string;
  certificateUrl?: string;
  status: 'valid' | 'expired' | 'pending';
}

export interface ApprovalRequest {
  id: string;
  type: 'profile_edit' | 'allocation_date' | 'certification' | 'other';
  requestedBy: string;
  requestedById: string;
  description: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectReason?: string;
  metadata?: Record<string, unknown>;
}

export interface Notification {
  id: string;
  type: 'approval' | 'rejection' | 'proposal_update' | 'allocation_update' | 'reminder' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface TableColumn<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  render?: (value: unknown, row: T) => React.ReactNode;
}

export interface FilterOption {
  label: string;
  value: string;
}
