import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EventCard from '@/components/EventCard';
import HeroSlider from '@/components/HeroSlider';
import Link from 'next/link';
import styles from './page.module.css';

async function getFeaturedEvents() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/events`, { cache: 'no-store' });
    const data = await res.json();
    if (data.success) {
      return data.data.filter(e => e.featured).slice(0, 3);
    }
    return [];
  } catch {
    return [];
  }
}

const stats = [
  { value: '50+', label: 'Events Hosted', icon: 'uil-calendar-alt' },
  { value: '10K+', label: 'Registrations', icon: 'uil-users-alt' },
  { value: '25+', label: 'Cities', icon: 'uil-map-marker' },
  { value: '4.9', label: 'User Rating', icon: 'uil-star' },
];

const categories = [
  { icon: 'uil-flower', name: 'Cultural', desc: 'Peraheras and Traditional Festivals' },
  { icon: 'uil-moon', name: 'Religious', desc: 'Vesak, Poya and Sacred Events' },
  { icon: 'uil-football', name: 'Sports', desc: 'Cricket, Athletics and More' },
  { icon: 'uil-music', name: 'Music', desc: 'Concerts and Award Shows' },
  { icon: 'uil-laptop', name: 'Technology', desc: 'Tech Summits and Hackathons' },
  { icon: 'uil-restaurant', name: 'Food', desc: 'Culinary Festivals and Food Fairs' },
];

export default async function HomePage() {
  const featuredEvents = await getFeaturedEvents();

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <HeroSlider />
        <div className={styles.heroParticles}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className={styles.particle} style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}></div>
          ))}
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>Sri Lanka&apos;s #1 Event Platform</span>
          </div>
          <h1 className={styles.heroTitle}>
            Discover & Experience
            <br />
            <span className="gradient-text">Amazing Events</span>
            <br />
            Across Sri Lanka
          </h1>
          <p className={styles.heroSubtitle}>
            From the grandeur of Kandy Perahera to cutting-edge tech summits -
            find, explore, and register for the best events in the Pearl of the Indian Ocean.
          </p>
          <div className={styles.heroCta}>
            <Link href="/events" className="btn-primary">
              <span>Explore Events</span>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/register" className="btn-secondary">
              <span>Register Now</span>
            </Link>
          </div>

          <div className={styles.heroStats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.heroStat}>
                <span className={styles.heroStatIcon}><i className={`uil ${s.icon}`}></i></span>
                <span className={styles.heroStatValue}>{s.value}</span>
                <span className={styles.heroStatLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.heroScroll}>
          <span>Scroll Down</span>
          <div className={styles.scrollLine}></div>
        </div>
      </section>

      {/* Categories Section */}
      <section className={`${styles.categoriesSection} section`}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Event Categories</div>
            <h2 style={{ fontSize: '2.2rem' }}>
              Find Events By <span className="gradient-text">Category</span>
            </h2>
            <div className="divider"></div>
          </div>

          <div className={styles.categoriesGrid}>
            {categories.map((cat) => (
              <Link href="/events" key={cat.name} className={styles.categoryCard}>
                <div className={styles.catIcon}><i className={`uil ${cat.icon}`}></i></div>
                <h3 className={styles.catName}>{cat.name}</h3>
                <p className={styles.catDesc}>{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      {featuredEvents.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-tag">Featured</div>
              <h2 style={{ fontSize: '2.2rem' }}>
                Upcoming <span className="gradient-text">Highlights</span>
              </h2>
              <div className="divider"></div>
            </div>

            <div className="events-grid">
              {featuredEvents.map((event, idx) => (
                <EventCard key={event._id} event={event} delay={idx * 150} />
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <Link href="/events" className="btn-primary">
                <span>View All Events</span>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaGlow}></div>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <div className={styles.ctaEmoji}><i className="uil uil-award"></i></div>
              <h2 className={styles.ctaTitle}>
                Ready to Join the Experience?
              </h2>
              <p className={styles.ctaText}>
                Register for your favorite events and be part of Sri Lanka&apos;s most vibrant cultural moments.
              </p>
              <div className={styles.ctaButtons}>
                <Link href="/events" className="btn-primary">
                  <span>Browse Events</span>
                </Link>
                <Link href="/contact" className="btn-secondary">
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
