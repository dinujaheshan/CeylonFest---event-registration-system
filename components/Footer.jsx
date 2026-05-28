import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.glow}></div>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <div className={styles.logoIconWrap}>
                <i className="uil uil-star"></i>
              </div>
              <span className={styles.logoText}>Ceylon<span className={styles.logoAccent}>Fest</span></span>
            </div>
            <p className={styles.tagline}>
              Sri Lanka&apos;s premier event discovery and registration platform. Celebrating the rich culture, traditions, and innovations of the Pearl of the Indian Ocean.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <i className="uil uil-facebook-f"></i>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter / X">
                <i className="uil uil-twitter"></i>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <i className="uil uil-instagram"></i>
              </a>
              <a href="#" className={styles.socialLink} aria-label="YouTube">
                <i className="uil uil-youtube"></i>
              </a>
            </div>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li><Link href="/" className={styles.link}><i className="uil uil-home-alt"></i> Home</Link></li>
              <li><Link href="/events" className={styles.link}><i className="uil uil-calendar-alt"></i> Events</Link></li>
              <li><Link href="/gallery" className={styles.link}><i className="uil uil-images"></i> Gallery</Link></li>
              <li><Link href="/contact" className={styles.link}><i className="uil uil-envelope"></i> Contact Us</Link></li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Event Categories</h4>
            <ul className={styles.linkList}>
              <li><Link href="/events" className={styles.link}><i className="uil uil-flower"></i> Cultural Events</Link></li>
              <li><Link href="/events" className={styles.link}><i className="uil uil-moon"></i> Religious Festivals</Link></li>
              <li><Link href="/events" className={styles.link}><i className="uil uil-football"></i> Sports Events</Link></li>
              <li><Link href="/events" className={styles.link}><i className="uil uil-music"></i> Music and Arts</Link></li>
              <li><Link href="/events" className={styles.link}><i className="uil uil-laptop"></i> Technology</Link></li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.contactIcon}><i className="uil uil-map-marker"></i></span>
                <span>No. 1, Temple Road<br/>Colombo 07, Sri Lanka</span>
              </li>
              <li>
                <span className={styles.contactIcon}><i className="uil uil-phone"></i></span>
                <span>+94 11 234 5678</span>
              </li>
              <li>
                <span className={styles.contactIcon}><i className="uil uil-envelope-alt"></i></span>
                <span>info@ceylonfest.lk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {year} CeylonFest. All rights reserved. Made with <i className="uil uil-heart" style={{ color: '#FF6B2B' }}></i> in Sri Lanka
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Privacy Policy</a>
            <a href="#" className={styles.bottomLink}>Terms of Service</a>
            <Link href="/admin" className={styles.bottomLink}>Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
