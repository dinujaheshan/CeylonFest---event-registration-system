'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './AdminSidebar.module.css';

const navItems = [
  { href: '/admin/dashboard', icon: 'uil-chart-bar', label: 'Dashboard' },
  { href: '/admin/registrations', icon: 'uil-clipboard-notes', label: 'Registrations' },
  { href: '/admin/contacts', icon: 'uil-chat-bubble-user', label: 'Messages' },
  { href: '/admin/events', icon: 'uil-calendar-alt', label: 'Manage Events' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin');
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button className={styles.mobileToggle} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle sidebar">
        <i className={`uil ${mobileOpen ? 'uil-times' : 'uil-bars'}`}></i>
      </button>

      {/* Overlay */}
      {mobileOpen && <div className={styles.overlay} onClick={() => setMobileOpen(false)}></div>}

      <aside className={`${styles.sidebar} ${mobileOpen ? styles.mobileVisible : ''}`}>
        <div className={styles.logo}>
          <div className={styles.logoIconWrap}>
            <i className="uil uil-star"></i>
          </div>
          <div>
            <div className={styles.logoText}>Ceylon<span className={styles.logoAccent}>Fest</span></div>
            <div className={styles.logoSub}>Admin Panel</div>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <i className={`uil ${item.icon} ${styles.navIcon}`}></i>
              <span className={styles.navLabel}>{item.label}</span>
              {pathname === item.href && <div className={styles.activeIndicator}></div>}
            </Link>
          ))}
        </nav>

        <div className={styles.bottom}>
          <div className={styles.divider}></div>
          <Link href="/" className={styles.websiteLink}>
            <i className="uil uil-globe"></i>
            <span>View Website</span>
          </Link>
          <button
            className={styles.logoutBtn}
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <i className="uil uil-sign-out-alt"></i>
            <span>{loggingOut ? 'Logging out...' : 'Logout'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
