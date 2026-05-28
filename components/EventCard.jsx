import Link from 'next/link';
import styles from './EventCard.module.css';

const categoryIcons = {
  Cultural: 'uil-flower',
  Religious: 'uil-moon',
  Sports: 'uil-football',
  Music: 'uil-music',
  Technology: 'uil-laptop',
  Business: 'uil-briefcase',
  Food: 'uil-restaurant',
  Art: 'uil-palette',
  Other: 'uil-star',
};

export default function EventCard({ event, delay = 0 }) {
  const eventDate = new Date(event.date);
  const day = eventDate.getDate();
  const month = eventDate.toLocaleString('en', { month: 'short' }).toUpperCase();
  const year = eventDate.getFullYear();

  const categoryClass = event.category?.toLowerCase() || 'other';
  const iconClass = categoryIcons[event.category] || 'uil-star';
  const isFree = event.price === 0;

  return (
    <div className={styles.card} style={{ animationDelay: `${delay}ms` }}>
      <div className={styles.imageWrapper}>
        {event.imageUrl ? (
          <img src={event.imageUrl} alt={event.title} className={styles.image} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <i className={`uil ${iconClass}`}></i>
          </div>
        )}
        <div className={styles.imageOverlay}></div>

        {event.featured && (
          <div className={styles.featuredBadge}>
            <i className="uil uil-star"></i> Featured
          </div>
        )}

        <div className={styles.dateBadge}>
          <span className={styles.day}>{day}</span>
          <span className={styles.month}>{month}</span>
          <span className={styles.year}>{year}</span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={`badge badge-${categoryClass} ${styles.categoryBadge}`}>
            <i className={`uil ${iconClass}`}></i> {event.category}
          </span>
          <span className={`badge ${isFree ? 'badge-free' : 'badge-paid'}`}>
            {isFree ? (
              <><i className="uil uil-gift"></i> Free</>
            ) : (
              <>Rs. {event.price?.toLocaleString()}</>
            )}
          </span>
        </div>

        <h3 className={styles.title}>{event.title}</h3>

        <div className={styles.details}>
          <div className={styles.detail}>
            <i className={`uil uil-clock ${styles.detailIcon}`}></i>
            <span>{event.time}</span>
          </div>
          <div className={styles.detail}>
            <i className={`uil uil-map-marker ${styles.detailIcon}`}></i>
            <span>{event.location}</span>
          </div>
          <div className={styles.detail}>
            <i className={`uil uil-building ${styles.detailIcon}`}></i>
            <span>{event.venue}</span>
          </div>
          <div className={styles.detail}>
            <i className={`uil uil-users-alt ${styles.detailIcon}`}></i>
            <span>{event.capacity?.toLocaleString()} capacity</span>
          </div>
        </div>

        <p className={styles.description}>
          {event.description?.substring(0, 110)}...
        </p>

        <div className={styles.actions}>
          <Link href={`/register?eventId=${event._id}&eventTitle=${encodeURIComponent(event.title)}`} className={styles.registerBtn}>
            <span>Register Now</span>
            <i className="uil uil-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
