import AdminSidebar from '@/components/AdminSidebar';
import styles from './layout.module.css';

export const metadata = {
  title: 'Admin Panel - Lanka Events',
  description: 'Lanka Events Administration Panel',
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
