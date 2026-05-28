'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EventCard from '@/components/EventCard';
import styles from './page.module.css';

const categories = ['All', 'Cultural', 'Religious', 'Sports', 'Music', 'Technology', 'Business', 'Food', 'Art', 'Other'];

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/events')
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          setEvents(data.data);
          setFiltered(data.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = events;
    if (activeCategory !== 'All') {
      result = result.filter(e => e.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(e =>
        e.title?.toLowerCase().includes(q) ||
        e.location?.toLowerCase().includes(q) ||
        e.venue?.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [activeCategory, search, events]);

  return (
    <main>
      <Navbar />

      <div className={styles.pageHeader}>
        <div className={styles.headerOrb}></div>
        <div className={styles.headerContent}>
          <div className="section-tag">All Events</div>
          <h1 className={styles.pageTitle}>
            Explore Sri Lanka&apos;s{' '}
            <span className="gradient-text">Best Events</span>
          </h1>
          <p className={styles.pageSubtitle}>
            From ancient cultural festivals to modern tech summits - find your perfect event
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Search & Filters */}
          <div className={styles.filterBar}>
            <div className={styles.searchWrapper}>
              <svg className={styles.searchIcon} width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <input
                id="event-search"
                type="text"
                placeholder="Search events, venues, cities..."
                className={styles.searchInput}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.categoryTabs}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`${styles.tab} ${activeCategory === cat ? styles.activeTab : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.resultsInfo}>
            <span>{filtered.length} event{filtered.length !== 1 ? 's' : ''} found</span>
            {(activeCategory !== 'All' || search) && (
              <button className={styles.clearBtn} onClick={() => { setActiveCategory('All'); setSearch(''); }}>
                Clear filters ✕
              </button>
            )}
          </div>

          {loading ? (
            <div className={styles.loadingState}>
              <div className="spinner"></div>
              <p>Loading events...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}><i className="uil uil-search"></i></div>
              <h3>No events found</h3>
              <p>Try adjusting your search or filters</p>
              <button className="btn-secondary" onClick={() => { setActiveCategory('All'); setSearch(''); }}>
                <span>Clear Filters</span>
              </button>
            </div>
          ) : (
            <div className="events-grid">
              {filtered.map((event, idx) => (
                <EventCard key={event._id} event={event} delay={idx * 100} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
