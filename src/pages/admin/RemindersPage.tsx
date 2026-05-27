import React, { useState } from 'react';
import { Send, Bell, Calendar, Users, Award, Briefcase } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import styles from '../PageStyles.module.css';

const REMINDERS = [
  { id: 'r1', icon: <Calendar size={18}/>,  title: 'Allocation Expiry',      desc: 'Notify employees whose allocations end within 30 days.' },
  { id: 'r2', icon: <Briefcase size={18}/>, title: 'Open Requirements',      desc: 'Remind leaders of open requirements pending for over 14 days.' },
  { id: 'r3', icon: <Award size={18}/>,     title: 'Expiring Certifications', desc: 'Alert employees about certifications expiring in 60 days.' },
  { id: 'r4', icon: <Users size={18}/>,     title: 'Bench Update',           desc: 'Send bench status summary to all delivery managers.' },
  { id: 'r5', icon: <Bell size={18}/>,      title: 'Pending Approvals',      desc: 'Remind admins of approvals pending for over 3 days.' },
  { id: 'r6', icon: <Send size={18}/>,      title: 'Proposal Follow-up',     desc: 'Follow up on proposals in screening/interview for over 7 days.' },
];

export function RemindersPage() {
  const [sent, setSent] = useState<Set<string>>(new Set());

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Reminders</h2>
          <p className={styles.pageSubtitle}>Manually trigger email reminders and notifications</p>
        </div>
      </div>
      <div className={styles.reminderGrid}>
        {REMINDERS.map((r) => (
          <div key={r.id} className={styles.reminderCard}>
            <div className={styles.reminderIcon}>{r.icon}</div>
            <div>
              <p className={styles.reminderTitle}>{r.title}</p>
              <p className={styles.reminderDesc}>{r.desc}</p>
            </div>
            <Button
              variant={sent.has(r.id) ? 'ghost' : 'pill'}
              size="sm"
              icon={<Send size={13}/>}
              onClick={() => setSent((s) => new Set([...s, r.id]))}
            >
              {sent.has(r.id) ? 'Sent ✓' : 'Send Reminder'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
