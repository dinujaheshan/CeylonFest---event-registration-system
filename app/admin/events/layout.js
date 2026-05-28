import AdminSidebar from '@/components/AdminSidebar';
import styles from './layout.module.css';

export default function AdminEventsLayout({ children }) {
  return (
    <div className={styles.layout}>
      <AdminSidebar />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
