'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

function RegistrationForm() {
  const params = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    eventId: params.get('eventId') || '',
    eventTitle: params.get('eventTitle') || '',
    fullName: '',
    email: '',
    phone: '',
    nic: '',
    tickets: 1,
    specialRequirements: '',
  });

  useEffect(() => {
    fetch('/api/events')
      .then(r => r.json())
      .then(data => { if (data.success) setEvents(data.data); });
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.eventId) errs.eventId = 'Please select an event';
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    else if (form.fullName.trim().length < 3) errs.fullName = 'Name must be at least 3 characters';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^(\+94|0)[0-9]{9}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'Enter a valid Sri Lankan phone number';
    if (!form.nic.trim()) errs.nic = 'NIC number is required';
    else if (!/^([0-9]{9}[vVxX]|[0-9]{12})$/.test(form.nic.trim())) errs.nic = 'Enter a valid NIC (e.g. 123456789V or 200012345678)';
    if (form.tickets < 1 || form.tickets > 10) errs.tickets = 'Tickets must be between 1 and 10';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'eventId') {
        const selected = events.find(ev => ev._id === value);
        updated.eventTitle = selected?.title || '';
      }
      return updated;
    });
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, tickets: Number(form.tickets) }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErrors({ submit: data.error || 'Registration failed. Please try again.' });
      }
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className={styles.successCard}>
        <div className={styles.successIcon}><i className="uil uil-check-circle"></i></div>
        <h2 className={styles.successTitle}>Registration Successful!</h2>
        <p className={styles.successText}>
          You&apos;ve successfully registered for <strong>{form.eventTitle}</strong>.
          A confirmation will be sent to <strong>{form.email}</strong>.
        </p>
        <div className={styles.successDetails}>
          <div className={styles.successDetail}>
            <span><i className="uil uil-user"></i></span> <span>{form.fullName}</span>
          </div>
          <div className={styles.successDetail}>
            <span><i className="uil uil-ticket"></i></span> <span>{form.tickets} ticket{form.tickets > 1 ? 's' : ''}</span>
          </div>
          <div className={styles.successDetail}>
            <span><i className="uil uil-id-card"></i></span> <span>NIC: {form.nic}</span>
          </div>
        </div>
        <div className={styles.successActions}>
          <a href="/events" className="btn-primary"><span>Browse More Events</span></a>
          <button className="btn-secondary" onClick={() => {
            setSubmitted(false);
            setForm({ eventId: '', eventTitle: '', fullName: '', email: '', phone: '', nic: '', tickets: 1, specialRequirements: '' });
          }}>
            <span>New Registration</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>
          <span className={styles.sectionNum}>01</span> Select Event
        </h3>
        <div className="form-group">
          <label className="form-label" htmlFor="eventId">Event *</label>
          <select
            id="eventId"
            name="eventId"
            className={`form-select ${errors.eventId ? 'error' : ''}`}
            value={form.eventId}
            onChange={handleChange}
          >
            <option value="">Choose an Event</option>
            {events.map(ev => (
              <option key={ev._id} value={ev._id}>
                {ev.title} ({new Date(ev.date).toLocaleDateString('en-LK', { day: 'numeric', month: 'short', year: 'numeric' })})
              </option>
            ))}
          </select>
          {errors.eventId && <span className="form-error">⚠️ {errors.eventId}</span>}
        </div>
      </div>

      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>
          <span className={styles.sectionNum}>02</span> Personal Information
        </h3>
        <div className={styles.formGrid}>
          <div className="form-group">
            <label className="form-label" htmlFor="fullName">Full Name *</label>
            <input id="fullName" name="fullName" type="text" className={`form-input ${errors.fullName ? 'error' : ''}`}
              placeholder="e.g. Kasun Perera" value={form.fullName} onChange={handleChange} />
            {errors.fullName && <span className="form-error">⚠️ {errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="nic">NIC Number *</label>
            <input id="nic" name="nic" type="text" className={`form-input ${errors.nic ? 'error' : ''}`}
              placeholder="e.g. 123456789V or 200012345678" value={form.nic} onChange={handleChange} />
            {errors.nic && <span className="form-error">⚠️ {errors.nic}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address *</label>
            <input id="email" name="email" type="email" className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="your@email.com" value={form.email} onChange={handleChange} />
            {errors.email && <span className="form-error">⚠️ {errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="phone">Phone Number *</label>
            <input id="phone" name="phone" type="tel" className={`form-input ${errors.phone ? 'error' : ''}`}
              placeholder="+94 77 123 4567" value={form.phone} onChange={handleChange} />
            {errors.phone && <span className="form-error">⚠️ {errors.phone}</span>}
          </div>
        </div>
      </div>

      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>
          <span className={styles.sectionNum}>03</span> Booking Details
        </h3>
        <div className={styles.formGrid}>
          <div className="form-group">
            <label className="form-label" htmlFor="tickets">Number of Tickets *</label>
            <div className={styles.ticketSelector}>
              <button type="button" className={styles.ticketBtn} onClick={() => setForm(p => ({ ...p, tickets: Math.max(1, p.tickets - 1) }))}>−</button>
              <span className={styles.ticketCount}>{form.tickets}</span>
              <button type="button" className={styles.ticketBtn} onClick={() => setForm(p => ({ ...p, tickets: Math.min(10, p.tickets + 1) }))}>+</button>
            </div>
            {errors.tickets && <span className="form-error">⚠️ {errors.tickets}</span>}
          </div>

          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label" htmlFor="specialRequirements">Special Requirements <span style={{ color: 'rgba(255,255,255,0.4)' }}>(optional)</span></label>
            <textarea id="specialRequirements" name="specialRequirements" className="form-textarea" rows={3}
              placeholder="Any dietary needs, accessibility requirements, etc." value={form.specialRequirements} onChange={handleChange} />
          </div>
        </div>
      </div>

      {errors.submit && (
        <div className={styles.submitError}>⚠️ {errors.submit}</div>
      )}

      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading ? (
          <><div className={styles.btnSpinner}></div><span>Registering...</span></>
        ) : (
          <><span>Complete Registration</span>
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </>
        )}
      </button>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <main>
      <Navbar />

      <div className={styles.pageHeader}>
        <div className={styles.headerOrb}></div>
        <div className={styles.headerContent}>
          <div className="section-tag">Registration</div>
          <h1 className={styles.pageTitle}>
            Register for an <span className="gradient-text">Event</span>
          </h1>
          <p className={styles.pageSubtitle}>Fill in your details to secure your spot</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.formCard}>
              <Suspense fallback={<div className={styles.formLoading}><div className="spinner"></div></div>}>
                <RegistrationForm />
              </Suspense>
            </div>

            <div className={styles.sidebar}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}><i className="uil uil-clipboard-notes"></i> What You Need</h3>
                <ul className={styles.infoList}>
                  <li><i className="uil uil-check-circle"></i> Valid NIC or Passport</li>
                  <li><i className="uil uil-check-circle"></i> Active email address</li>
                  <li><i className="uil uil-check-circle"></i> Sri Lankan phone number</li>
                  <li><i className="uil uil-check-circle"></i> Payment ready (for paid events)</li>
                </ul>
              </div>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}><i className="uil uil-info-circle"></i> Good to Know</h3>
                <ul className={styles.infoList}>
                  <li><i className="uil uil-lock"></i> Your data is securely stored</li>
                  <li><i className="uil uil-envelope"></i> Confirmation sent via email</li>
                  <li><i className="uil uil-ticket"></i> Max 10 tickets per registration</li>
                  <li><i className="uil uil-bill"></i> LKR pricing for all paid events</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
