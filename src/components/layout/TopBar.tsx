import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, UserCircle, LogOut, Key, ChevronDown, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import type { Role } from '../../types';
import styles from './TopBar.module.css';

const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin',
  admin:       'Admin',
  employee:    'Employee',
  leader:      'Leader',
};

const ALL_ROLES: Role[] = ['super_admin', 'admin', 'employee', 'leader'];

interface TopBarProps {
  sidebarCollapsed: boolean;
}

export function TopBar({ sidebarCollapsed }: TopBarProps) {
  const navigate = useNavigate();
  const { user, role, logout, switchRole } = useAuth();
  const { unreadCount } = useNotifications();
  const { theme, toggleTheme } = useTheme();

  const [searchQuery, setSearchQuery]   = useState('');
  const [profileOpen, setProfileOpen]   = useState(false);
  const [roleDropOpen, setRoleDropOpen] = useState(false);
  const [notifOpen, setNotifOpen]       = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const roleRef    = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (roleRef.current    && !roleRef.current.contains(e.target as Node))    setRoleDropOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleLogout() {
    logout();
    navigate('/auth/login', { replace: true });
  }

  const offset = sidebarCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)';

  return (
    <header className={styles.topbar} style={{ left: offset }}>
      {/* Search */}
      <div className={styles.searchWrap}>
        <Search size={15} className={styles.searchIcon} />
        <input
          id="global-search"
          type="text"
          placeholder="Search employees, requirements, proposals…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
          aria-label="Global search"
        />
      </div>

      <div className={styles.right}>
        {/* Super Admin: Role Switcher */}
        {user?.role === 'super_admin' && (
          <div className={styles.dropdown} ref={roleRef}>
            <button
              className={styles.roleBtn}
              onClick={() => setRoleDropOpen((v) => !v)}
              aria-expanded={roleDropOpen}
              aria-haspopup="listbox"
              id="role-switcher-btn"
            >
              <span>Viewing as: <strong>{ROLE_LABELS[role ?? 'super_admin']}</strong></span>
              <ChevronDown size={13} />
            </button>
            {roleDropOpen && (
              <div className={`${styles.dropMenu} animate-slide-down`} role="listbox">
                {ALL_ROLES.map((r) => (
                  <button
                    key={r}
                    className={`${styles.dropItem} ${role === r ? styles.dropItemActive : ''}`}
                    onClick={() => { switchRole(r); setRoleDropOpen(false); }}
                    role="option"
                    aria-selected={role === r}
                  >
                    {ROLE_LABELS[r]}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Theme Toggle */}
        <button
          className={styles.iconBtn}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notification Bell */}
        <div className={styles.dropdown}>
          <button
            className={styles.iconBtn}
            onClick={() => setNotifOpen((v) => !v)}
            aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
            id="notification-bell"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className={styles.badge} aria-hidden="true">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          {/* Notification panel placeholder — full component in NotificationPanel */}
          {notifOpen && (
            <div className={`${styles.notifDrop} animate-slide-down`}>
              <div className={styles.notifHeader}>
                <span>Notifications</span>
                <button className={styles.notifClear} onClick={() => setNotifOpen(false)}>Close</button>
              </div>
              <p style={{ padding: '16px', color: 'var(--color-slate-text)', fontSize: '13px' }}>
                You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}.
              </p>
            </div>
          )}
        </div>

        {/* Profile dropdown */}
        <div className={styles.dropdown} ref={profileRef}>
          <button
            className={styles.profileBtn}
            onClick={() => setProfileOpen((v) => !v)}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            id="profile-menu-btn"
          >
            <div className={styles.avatarSmall}>
              {user?.name?.charAt(0).toUpperCase() ?? 'U'}
            </div>
            <div className={styles.profileMeta}>
              <span className={styles.profileName}>{user?.name}</span>
              <span className={styles.profileRole}>{ROLE_LABELS[role ?? 'employee']}</span>
            </div>
            <ChevronDown size={13} className={styles.chevron} />
          </button>

          {profileOpen && (
            <div className={`${styles.dropMenu} ${styles.profileMenu} animate-slide-down`} role="menu">
              <button className={styles.dropItem} role="menuitem" onClick={() => { navigate(`/${role?.replace('_', '-')}/profile`); setProfileOpen(false); }}>
                <UserCircle size={14} /> View Profile
              </button>
              <button className={styles.dropItem} role="menuitem" onClick={() => { navigate('/auth/change-password'); setProfileOpen(false); }}>
                <Key size={14} /> Change Password
              </button>
              <div className={styles.dropDivider} />
              <button className={`${styles.dropItem} ${styles.dropItemDanger}`} role="menuitem" onClick={handleLogout}>
                <LogOut size={14} /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
