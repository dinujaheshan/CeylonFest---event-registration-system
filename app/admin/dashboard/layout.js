import AdminSidebar from '@/components/AdminSidebar';
import styles from './layout.module.css';

export const metadata = {
  title: 'Admin Panel - CeylonFest',
  description: 'CeylonFest Administration Panel',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
  },
};

export default function AdminLayout({ children }) {
  return (
    <div className={styles.layout}>
      <AdminSidebar />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}
