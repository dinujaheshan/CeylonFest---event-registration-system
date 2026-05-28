'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

const contactInfo = [
  { icon: 'uil-map-marker', title: 'Our Office', lines: ['No. 1, Temple Road', 'Colombo 07, Western Province', 'Sri Lanka'] },
  { icon: 'uil-phone', title: 'Phone', lines: ['+94 11 234 5678', '+94 77 123 4567'] },
  { icon: 'uil-envelope-alt', title: 'Email', lines: ['info@ceylonfest.lk', 'support@ceylonfest.lk'] },
  { icon: 'uil-clock', title: 'Working Hours', lines: ['Mon to Fri: 9:00 AM to 6:00 PM', 'Sat: 9:00 AM to 1:00 PM'] },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 20) errs.message = 'Message must be at least 20 characters';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        showToast('✅ Message sent successfully! We\'ll get back to you soon.', 'success');
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        showToast('❌ Failed to send message. Please try again.', 'error');
      }
    } catch {
      showToast('❌ Network error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <Navbar />

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type === 'success' ? 'toast-success' : 'toast-error'} toast-container`} style={{ top: '80px' }}>
          {toast.msg}
        </div>
      )}

      <div className={styles.pageHeader}>
        <div className={styles.headerOrb}></div>
        <div className={styles.headerContent}>
          <div className="section-tag">Contact</div>
          <h1 className={styles.pageTitle}>
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className={styles.pageSubtitle}>We&apos;d love to hear from you. Send us a message and we&apos;ll respond promptly.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            {/* Contact Info */}
            <div className={styles.infoPanel}>
              <h2 className={styles.infoPanelTitle}>Contact Information</h2>
              <p className={styles.infoPanelText}>
                Have questions about events? Need help with registration? Our team in Sri Lanka is here to assist you.
              </p>

              <div className={styles.infoCards}>
                {contactInfo.map((info) => (
                  <div key={info.title} className={styles.infoCard}>
                    <div className={styles.infoIcon}><i className={`uil ${info.icon}`}></i></div>
                    <div>
                      <h4 className={styles.infoCardTitle}>{info.title}</h4>
                      {info.lines.map((line, i) => (
                        <p key={i} className={styles.infoCardLine}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Embed */}
              <div className={styles.mapWrapper}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.9266534694437!2d79.85636!3d6.9270786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25963120b1509%3A0x2db2c18a68712863!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '12px', filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Colombo, Sri Lanka Map"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Send a Message</h2>
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name *</label>
                    <input id="name" name="name" type="text" className={`form-input ${errors.name ? 'error' : ''}`}
                      placeholder="Your full name" value={form.name} onChange={handleChange} />
                    {errors.name && <span className="form-error">⚠️ {errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="your@email.com" value={form.email} onChange={handleChange} />
                    {errors.email && <span className="form-error">⚠️ {errors.email}</span>}
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone <span style={{ color: 'rgba(255,255,255,0.4)' }}>(optional)</span></label>
                    <input id="phone" name="phone" type="tel" className="form-input"
                      placeholder="+94 77 xxx xxxx" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="subject">Subject *</label>
                    <input id="subject" name="subject" type="text" className={`form-input ${errors.subject ? 'error' : ''}`}
                      placeholder="How can we help?" value={form.subject} onChange={handleChange} />
                    {errors.subject && <span className="form-error">⚠️ {errors.subject}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message *</label>
                  <textarea id="message" name="message" className={`form-textarea ${errors.message ? 'error' : ''}`}
                    rows={5} placeholder="Tell us more about your inquiry..." value={form.message} onChange={handleChange} />
                  {errors.message && <span className="form-error">⚠️ {errors.message}</span>}
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', marginTop: '4px' }}>
                    {form.message.length} characters
                  </span>
                </div>

                <button type="submit" className={styles.submitBtn} disabled={loading}>
                  {loading ? (
                    <><div className={styles.btnSpinner}></div><span>Sending...</span></>
                  ) : (
                    <><span>Send Message</span>
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
