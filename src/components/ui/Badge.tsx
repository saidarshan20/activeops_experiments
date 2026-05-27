import React from 'react';
import styles from './Badge.module.css';

type BadgeVariant =
  | 'active' | 'bench' | 'exited'          // Employee status
  | 'open' | 'filled' | 'cancelled' | 'in_progress' | 'completed' // Requirement/Allocation status
  | 'pending' | 'approved' | 'rejected'    // Approval status
  | 'submitted' | 'screening' | 'interview' | 'offered' | 'joined' | 'withdrawn' // Proposal
  | 'valid' | 'expired'                    // Certification
  | 'high' | 'medium' | 'low'              // Priority
  | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

export function Badge({ variant = 'default', children, dot = false, className = '' }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className}`}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}
