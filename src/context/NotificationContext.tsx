import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Notification } from '../types';

interface NotificationContextValue {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

// Stub notifications for demo
const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'approval', title: 'Profile Edit Approved', message: 'Your profile update request was approved.', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false },
  { id: 'n2', type: 'proposal_update', title: 'Proposal Status Changed', message: 'Your proposal for Senior Dev role moved to Interview stage.', timestamp: new Date(Date.now() - 7200000).toISOString(), read: false },
  { id: 'n3', type: 'reminder', title: 'Allocation Expiring Soon', message: 'Current project allocation ends in 7 days.', timestamp: new Date(Date.now() - 86400000).toISOString(), read: true },
];

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const addNotification = useCallback((n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newN: Notification = {
      ...n,
      id: `n_${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [newN, ...prev]);
  }, []);

  const markRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => setNotifications([]), []);

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markRead, markAllRead, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications(): NotificationContextValue {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used inside <NotificationProvider>');
  return ctx;
}
