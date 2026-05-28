'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

const EMPTY_FORM = {
  title: '', description: '', date: '', time: '', venue: '', location: '',
  category: 'Cultural', capacity: '', price: 0, imageUrl: '', featured: false,
  organizer: '', contactEmail: '', contactPhone: '',
};

const CATEGORIES = ['Cultural', 'Religious', 'Sports', 'Music', 'Technology', 'Business', 'Food', 'Art', 'Other'];

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editEvent, setEditEvent] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const loadEvents = () => {
    setLoading(true);
    fetch('/api/events')
      .then(r => r.json())
      .then(data => { if (data.success) setEvents(data.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { loadEvents(); }, []);

  const openCreate = () => { setEditEvent(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (ev) => {
    setEditEvent(ev);
    setForm({
      ...ev,
      date: ev.date ? ev.date.substring(0, 10) : '',
      capacity: ev.capacity?.toString() || '',
      price: ev.price?.toString() || '0',
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.venue || !form.organizer) {
      showToast('Please fill in all required fields', 'error'); return;
    }
    setSaving(true);
    const payload = { ...form, capacity: Number(form.capacity), price: Number(form.price) };
    try {
      const url = editEvent ? `/api/events/${editEvent._id}` : '/api/events';
      const method = editEvent ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (data.success) {
        showToast(editEvent ? 'Event updated successfully!' : 'Event created successfully!');
        setShowModal(false);
        loadEvents();
      } else {
        showToast(data.error || 'Failed to save event', 'error');
      }
    } catch {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this event? All registrations for this event will still exist.')) return;
    const res = await fetch(`/api/events/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) { showToast('Event deleted'); setEvents(prev => prev.filter(e => e._id !== id)); }
    else showToast('Failed to delete event', 'error');
  };

  const handleSeed = async () => {
    if (!confirm('Seed sample Sri Lankan events? This only works if no events exist.')) return;
    setSeeding(true);
    const res = await fetch('/api/admin/seed');
    const data = await res.json();
    if (data.success) { showToast(data.message); loadEvents(); }
    else showToast(data.message || 'Seed failed', 'error');
    setSeeding(false);
  };

  return (
    <div className={styles.page}>
      {toast && (
        <div className={`toast ${toast.type === 'success' ? 'toast-success' : 'toast-error'}`}
          style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 9999 }}>
          {toast.msg}
        </div>
      )}

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Manage Events</h1>
          <p className={styles.subtitle}>{events.length} event{events.length !== 1 ? 's' : ''} total</p>
        </div>
        <div className={styles.headerActions}>
          {events.length === 0 && (
            <button className={styles.seedBtn} onClick={handleSeed} disabled={seeding}>
              {seeding ? <><div className={styles.btnSpinner}></div> Seeding...</> : <><i className="uil uil-leaf"></i> Seed Sample Events</>}
            </button>
          )}
          <button className={styles.addBtn} onClick={openCreate}>+ Add New Event</button>
        </div>
      </div>

      <div className={styles.eventsGrid}>
        {loading ? (
          <div className={styles.loadingState}><div className="spinner"></div><p>Loading events...</p></div>
        ) : events.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}><i className="uil uil-calendar-alt"></i></div>
            <p>No events yet. Create one or seed sample events.</p>
            <button className={styles.addBtn} onClick={openCreate}>+ Add First Event</button>
          </div>
        ) : (
          events.map((ev) => {
            const evDate = new Date(ev.date);
            return (
              <div key={ev._id} className={styles.eventRow}>
                <div className={styles.eventRowImage}>
                  {ev.imageUrl
                    ? <img src={ev.imageUrl} alt={ev.title} className={styles.rowThumb} />
                    : <div className={styles.rowThumbPlaceholder}>🎪</div>
                  }
                </div>
                <div className={styles.eventRowInfo}>
                  <div className={styles.eventRowTitle}>
                    {ev.title}
                    {ev.featured && <span className={styles.featuredTag}>⭐ Featured</span>}
                  </div>
                  <div className={styles.eventRowMeta}>
                    <span><i className="uil uil-calendar-alt"></i> {evDate.toLocaleDateString('en-LK', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    <span><i className="uil uil-map-marker"></i> {ev.location}</span>
                    <span><i className="uil uil-tag-alt"></i> {ev.category}</span>
                    <span><i className="uil uil-users-alt"></i> {ev.capacity?.toLocaleString()} capacity</span>
                    <span>{ev.price > 0 ? <>Rs. {ev.price?.toLocaleString()}</> : <><i className="uil uil-gift"></i> Free</>}</span>
                  </div>
                </div>
                <div className={styles.eventRowActions}>
                  <button className={`${styles.actionBtn} ${styles.editBtn}`} onClick={() => openEdit(ev)}><i className="uil uil-edit"></i> Edit</button>
                  <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(ev._id)}><i className="uil uil-trash-alt"></i> Delete</button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>{editEvent ? <><i className="uil uil-edit"></i> Edit Event</> : <><i className="uil uil-plus-circle"></i> Create New Event</>}</h2>
              <button className={styles.closeBtn} onClick={() => setShowModal(false)}><i className="uil uil-times"></i></button>
            </div>
            <form onSubmit={handleSave} className={styles.modalForm}>
              <div className={styles.formGrid2}>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Title *</label>
                  <input name="title" type="text" className="form-input" placeholder="Event title" value={form.title} onChange={handleChange} required />
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Description *</label>
                  <textarea name="description" className="form-textarea" rows={3} placeholder="Event description" value={form.description} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input name="date" type="date" className="form-input" value={form.date} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Time *</label>
                  <input name="time" type="text" className="form-input" placeholder="e.g. 07:00 PM" value={form.time} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Venue *</label>
                  <input name="venue" type="text" className="form-input" placeholder="Venue name" value={form.venue} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Location *</label>
                  <input name="location" type="text" className="form-input" placeholder="City, Province" value={form.location} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select name="category" className="form-select" value={form.category} onChange={handleChange}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Capacity</label>
                  <input name="capacity" type="number" className="form-input" placeholder="Max attendees" value={form.capacity} onChange={handleChange} min="1" />
                </div>
                <div className="form-group">
                  <label className="form-label">Price (LKR) - 0 for free</label>
                  <input name="price" type="number" className="form-input" placeholder="0" value={form.price} onChange={handleChange} min="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Organizer *</label>
                  <input name="organizer" type="text" className="form-input" placeholder="Organizer name" value={form.organizer} onChange={handleChange} required />
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Image URL</label>
                  <input name="imageUrl" type="url" className="form-input" placeholder="https://..." value={form.imageUrl} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Email</label>
                  <input name="contactEmail" type="email" className="form-input" placeholder="contact@example.com" value={form.contactEmail} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Phone</label>
                  <input name="contactPhone" type="tel" className="form-input" placeholder="+94 11 xxx xxxx" value={form.contactPhone} onChange={handleChange} />
                </div>
                <div className={styles.checkboxGroup}>
                  <input id="featured" name="featured" type="checkbox" className={styles.checkbox} checked={form.featured} onChange={handleChange} />
                  <label htmlFor="featured" className={styles.checkboxLabel}><i className="uil uil-star"></i> Mark as Featured Event</label>
                </div>
              </div>
              <div className={styles.modalActions}>
                <button type="button" className={styles.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className={styles.saveBtn} disabled={saving}>
                  {saving ? <><div className={styles.btnSpinner}></div> Saving...</> : editEvent ? <><i className="uil uil-check-circle"></i> Update Event</> : <><i className="uil uil-plus-circle"></i> Create Event</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
