'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetch('/api/contacts')
      .then(r => r.json())
      .then(data => {
        if (data.success) { setContacts(data.data); setFiltered(data.data); }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!search.trim()) { setFiltered(contacts); return; }
    const q = search.toLowerCase();
    setFiltered(contacts.filter(c =>
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.subject?.toLowerCase().includes(q)
    ));
  }, [search, contacts]);

  const handleMarkRead = async (id) => {
    const res = await fetch(`/api/contacts/${id}`, { method: 'PATCH' });
    const data = await res.json();
    if (data.success) {
      setContacts(prev => prev.map(c => c._id === id ? { ...c, isRead: true } : c));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    const res = await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      setContacts(prev => prev.filter(c => c._id !== id));
      if (expanded === id) setExpanded(null);
    }
  };

  const unreadCount = contacts.filter(c => !c.isRead).length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            Messages
            {unreadCount > 0 && <span className={styles.unreadBadge}>{unreadCount} new</span>}
          </h1>
          <p className={styles.subtitle}>Contact form submissions from website visitors</p>
        </div>
      </div>

      <div className={styles.searchBar}>
        <svg className={styles.searchIcon} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <input
          id="contact-search"
          type="text"
          className={styles.searchInput}
          placeholder="Search by name, email or subject..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <p className={styles.count}>{filtered.length} message{filtered.length !== 1 ? 's' : ''} found</p>

      <div className={styles.card}>
        {loading ? (
          <div className={styles.loadingState}><div className="spinner"></div><p>Loading messages...</p></div>
        ) : filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}><i className="uil uil-chat-bubble-user"></i></div>
            <p>{contacts.length === 0 ? 'No messages yet.' : 'No results match your search.'}</p>
          </div>
        ) : (
          <div className={styles.messageList}>
            {filtered.map((contact) => (
              <div
                key={contact._id}
                className={`${styles.messageRow} ${!contact.isRead ? styles.unreadRow : ''} ${expanded === contact._id ? styles.expandedRow : ''}`}
              >
                <div className={styles.messageHeader} onClick={() => {
                  setExpanded(expanded === contact._id ? null : contact._id);
                  if (!contact.isRead) handleMarkRead(contact._id);
                }}>
                  <div className={styles.messageLeft}>
                    {!contact.isRead && <span className={styles.unreadDot}></span>}
                    <div className={styles.avatar}>{contact.name?.[0]?.toUpperCase() || '?'}</div>
                    <div className={styles.messageInfo}>
                      <span className={styles.messageName}>{contact.name}</span>
                      <span className={styles.messageEmail}>{contact.email}</span>
                    </div>
                  </div>
                  <div className={styles.messageCenter}>
                    <span className={styles.messageSubject}>{contact.subject}</span>
                    <span className={styles.messagePreview}>{contact.message?.substring(0, 60)}...</span>
                  </div>
                  <div className={styles.messageRight}>
                    <span className={`${styles.statusBadge} ${contact.isRead ? styles.read : styles.unread}`}>
                      {contact.isRead ? 'Read' : 'New'}
                    </span>
                    <span className={styles.messageDate}>
                      {new Date(contact.createdAt).toLocaleDateString('en-LK')}
                    </span>
                    <span className={styles.chevron}>{expanded === contact._id ? '▲' : '▼'}</span>
                  </div>
                </div>

                {expanded === contact._id && (
                  <div className={styles.messageBody}>
                    <div className={styles.messageDetails}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}><i className="uil uil-envelope-alt"></i> Email</span>
                        <a href={`mailto:${contact.email}`} className={styles.detailValue}>{contact.email}</a>
                      </div>
                      {contact.phone && (
                        <div className={styles.detailItem}>
                          <span className={styles.detailLabel}><i className="uil uil-phone"></i> Phone</span>
                          <span className={styles.detailValue}>{contact.phone}</span>
                        </div>
                      )}
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}><i className="uil uil-clock"></i> Received</span>
                        <span className={styles.detailValue}>
                          {new Date(contact.createdAt).toLocaleString('en-LK')}
                        </span>
                      </div>
                    </div>
                    <div className={styles.fullMessage}>
                      <p className={styles.fullMessageLabel}>Message</p>
                      <p className={styles.fullMessageText}>{contact.message}</p>
                    </div>
                    <div className={styles.messageActions}>
                      {!contact.isRead && (
                        <button className={`${styles.actionBtn} ${styles.markReadBtn}`} onClick={() => handleMarkRead(contact._id)}>
                          <i className="uil uil-check"></i> Mark as Read
                        </button>
                      )}
                      <a href={`mailto:${contact.email}?subject=Re: ${contact.subject}`} className={`${styles.actionBtn} ${styles.replyBtn}`}>
                        <i className="uil uil-corner-up-left"></i> Reply
                      </a>
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(contact._id)}>
                        <i className="uil uil-trash-alt"></i> Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
