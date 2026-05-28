'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ events: 0, registrations: 0, contacts: 0, unread: 0 });
  const [recentRegistrations, setRecentRegistrations] = useState([]);
  const [recentContacts, setRecentContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/events').then(r => r.json()),
      fetch('/api/registrations').then(r => r.json()),
      fetch('/api/contacts').then(r => r.json()),
    ]).then(([evts, regs, cons]) => {
      const contacts = cons.success ? cons.data : [];
      setStats({
        events: evts.success ? evts.data.length : 0,
        registrations: regs.success ? regs.data.length : 0,
        contacts: contacts.length,
        unread: contacts.filter(c => !c.isRead).length,
      });
      setRecentRegistrations(regs.success ? regs.data.slice(0, 5) : []);
      setRecentContacts(contacts.slice(0, 5));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: 'uil-calendar-alt', label: 'Total Events', value: stats.events, color: '#7B3FD4', link: '/admin/events' },
    { icon: 'uil-clipboard-notes', label: 'Registrations', value: stats.registrations, color: '#F5A623', link: '/admin/registrations' },
    { icon: 'uil-chat-bubble-user', label: 'Contact Messages', value: stats.contacts, color: '#2ECC71', link: '/admin/contacts' },
    { icon: 'uil-bell', label: 'Unread Messages', value: stats.unread, color: '#FF6B2B', link: '/admin/contacts' },
  ];

  if (loading) {
    return (
      <div className={styles.loadingState}>
        <div className="spinner" style={{ width: '48px', height: '48px', borderWidth: '4px' }}></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Welcome back, Admin 👋</p>
        </div>
        <div className={styles.headerActions}>
          <Link href="/admin/events" className={styles.addEventBtn}>
            + Add New Event
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {statCards.map((stat) => (
          <Link href={stat.link} key={stat.label} className={styles.statCard} style={{ '--accent': stat.color }}>
            <div className={styles.statIcon}><i className={`uil ${stat.icon}`}></i></div>
            <div className={styles.statInfo}>
              <div className={styles.statValue}>{stat.value.toLocaleString()}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
            <div className={styles.statGlow} style={{ background: stat.color }}></div>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className={styles.activityGrid}>
        {/* Recent Registrations */}
        <div className={styles.tableCard}>
          <div className={styles.tableHeader}>
            <h2 className={styles.tableTitle}>Recent Registrations</h2>
            <Link href="/admin/registrations" className={styles.viewAllLink}>View All →</Link>
          </div>
          {recentRegistrations.length === 0 ? (
            <div className={styles.emptyState}>No registrations yet</div>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Event</th>
                    <th>Tickets</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRegistrations.map((reg) => (
                    <tr key={reg._id}>
                      <td>{reg.fullName}</td>
                      <td className={styles.ellipsis}>{reg.eventTitle}</td>
                      <td><span className={styles.ticketBadge}>{reg.tickets}</span></td>
                      <td>{new Date(reg.createdAt).toLocaleDateString('en-LK')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent Contacts */}
        <div className={styles.tableCard}>
          <div className={styles.tableHeader}>
            <h2 className={styles.tableTitle}>Recent Messages</h2>
            <Link href="/admin/contacts" className={styles.viewAllLink}>View All →</Link>
          </div>
          {recentContacts.length === 0 ? (
            <div className={styles.emptyState}>No messages yet</div>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Subject</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentContacts.map((c) => (
                    <tr key={c._id}>
                      <td>{c.name}</td>
                      <td className={styles.ellipsis}>{c.subject}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${c.isRead ? styles.read : styles.unread}`}>
                          {c.isRead ? 'Read' : 'New'}
                        </span>
                      </td>
                      <td>{new Date(c.createdAt).toLocaleDateString('en-LK')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
