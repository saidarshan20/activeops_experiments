import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Users, FileText, BarChart2, Briefcase, Award, CheckSquare,
  Bell, UserCircle, LayoutDashboard, List, BookOpen, ChevronLeft,
  ChevronRight, LogOut, Settings
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { Role } from '../../types';
import styles from './Sidebar.module.css';

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
}

function getNavItems(role: Role): NavItem[] {
  switch (role) {
    case 'admin':
      return [
        { to: '/admin/employees',    icon: <Users size={18}/>,        label: 'Employees'      },
        { to: '/admin/requirements', icon: <FileText size={18}/>,     label: 'Requirements'   },
        { to: '/admin/allocations',  icon: <BarChart2 size={18}/>,    label: 'Allocations'    },
        { to: '/admin/proposals',    icon: <Briefcase size={18}/>,    label: 'Proposals'      },
        { to: '/admin/training',     icon: <Award size={18}/>,        label: 'Training'       },
        { to: '/admin/approvals',    icon: <CheckSquare size={18}/>,  label: 'Approvals'      },
        { to: '/admin/reminders',    icon: <Bell size={18}/>,         label: 'Reminders'      },
        { to: '/admin/profile',      icon: <UserCircle size={18}/>,   label: 'My Profile'     },
      ];
    case 'employee':
      return [
        { to: '/employee/profile',   icon: <UserCircle size={18}/>,   label: 'My Profile'     },
        { to: '/employee/requests',  icon: <CheckSquare size={18}/>,  label: 'Pending Requests'},
        { to: '/employee/allocations', icon: <BarChart2 size={18}/>,  label: 'Allocations'    },
        { to: '/employee/proposals', icon: <Briefcase size={18}/>,    label: 'Proposals'      },
        { to: '/employee/training',  icon: <Award size={18}/>,        label: 'Training'       },
      ];
    case 'leader':
      return [
        { to: '/leader/dashboard',   icon: <LayoutDashboard size={18}/>, label: 'Dashboard'   },
        { to: '/leader/resources',   icon: <Users size={18}/>,           label: 'Resources'   },
        { to: '/leader/training',    icon: <Award size={18}/>,           label: 'Training'    },
        { to: '/leader/requirements',icon: <FileText size={18}/>,        label: 'Requirements'},
        { to: '/leader/proposals',   icon: <Briefcase size={18}/>,       label: 'Proposals'  },
        { to: '/leader/profile',     icon: <UserCircle size={18}/>,      label: 'My Profile' },
      ];
    case 'super_admin':
      return [
        { to: '/super-admin/dashboard', icon: <LayoutDashboard size={18}/>, label: 'Dashboard'    },
        { to: '/admin/employees',       icon: <Users size={18}/>,           label: 'Employees'    },
        { to: '/admin/requirements',    icon: <FileText size={18}/>,        label: 'Requirements' },
        { to: '/admin/allocations',     icon: <BarChart2 size={18}/>,       label: 'Allocations'  },
        { to: '/admin/proposals',       icon: <Briefcase size={18}/>,       label: 'Proposals'    },
        { to: '/admin/approvals',       icon: <CheckSquare size={18}/>,     label: 'Approvals'    },
        { to: '/super-admin/users',     icon: <Settings size={18}/>,        label: 'User Setup'   },
      ];
    default: return [];
  }
}

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  if (!role) return null;
  const navItems = getNavItems(role);

  function handleLogout() {
    logout();
    navigate('/auth/login', { replace: true });
  }

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoMark}>A</div>
        {!collapsed && <span className={styles.logoText}>ActiveOps</span>}
      </div>

      {/* Nav */}
      <nav className={styles.nav} aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
            }
            title={collapsed ? item.label : undefined}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom: user + logout */}
      <div className={styles.bottom}>
        <div className={styles.userRow} title={collapsed ? `${user?.name} · ${user?.designation}` : undefined}>
          <div className={styles.avatar}>
            {user?.name?.charAt(0).toUpperCase() ?? 'U'}
          </div>
          {!collapsed && (
            <div className={styles.userInfo}>
              <span className={styles.userName}>{user?.name}</span>
              <span className={styles.userRole}>{user?.designation ?? role}</span>
            </div>
          )}
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout} title="Log out" aria-label="Log out">
          <LogOut size={16} />
        </button>
      </div>

      {/* Collapse toggle */}
      <button className={styles.collapseBtn} onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
}
