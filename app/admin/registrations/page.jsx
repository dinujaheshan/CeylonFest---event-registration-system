'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function AdminRegistrationsPage() {
  const [registrations, setRegistrations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/registrations')
      .then(r => r.json())
      .then(data => {
        if (data.success) { setRegistrations(data.data); setFiltered(data.data); }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!search.trim()) { setFiltered(registrations); return; }
    const q = search.toLowerCase();
    setFiltered(registrations.filter(r =>
      r.fullName?.toLowerCase().includes(q) ||
      r.email?.toLowerCase().includes(q) ||
      r.nic?.toLowerCase().includes(q) ||
      r.eventTitle?.toLowerCase().includes(q)
    ));
  }, [search, registrations]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this registration?')) return;
    const res = await fetch(`/api/registrations/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      setRegistrations(prev => prev.filter(r => r._id !== id));
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Registrations</h1>
          <p className={styles.subtitle}>All event registrations from users</p>
        </div>
      </div>

      <div className={styles.searchBar}>
        <svg className={styles.searchIcon} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <input
          id="reg-search"
          type="text"
          className={styles.searchInput}
          placeholder="Search by name, email, NIC, or event..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <p className={styles.count}>{filtered.length} registration{filtered.length !== 1 ? 's' : ''} found</p>

      <div className={styles.card}>
        {loading ? (
          <div className={styles.loadingState}><div className="spinner"></div><p>Loading registrations...</p></div>
        ) : filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}><i className="uil uil-clipboard-notes"></i></div>
            <p>{registrations.length === 0 ? 'No registrations yet.' : 'No results match your search.'}</p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Full Name</th>
                  <th>NIC</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Event</th>
                  <th>Tickets</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((reg, idx) => (
                  <tr key={reg._id}>
                    <td style={{ color: 'rgba(255,255,255,0.35)' }}>{idx + 1}</td>
                    <td style={{ fontWeight: 600, color: 'white' }}>{reg.fullName}</td>
                    <td><span className={styles.nicText}>{reg.nic}</span></td>
                    <td style={{ color: 'rgba(255,255,255,0.6)' }}>{reg.email}</td>
                    <td style={{ color: 'rgba(255,255,255,0.6)' }}>{reg.phone}</td>
                    <td style={{ maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{reg.eventTitle}</td>
                    <td style={{ textAlign: 'center', fontWeight: 700, color: '#F5A623' }}>{reg.tickets}</td>
                    <td style={{ whiteSpace: 'nowrap', color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>
                      {new Date(reg.createdAt).toLocaleDateString('en-LK')}
                    </td>
                    <td>
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(reg._id)}>
                        <i className="uil uil-trash-alt"></i> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
