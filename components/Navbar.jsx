'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '/', label: 'Home', icon: 'uil-home' },
  { href: '/events', label: 'Events', icon: 'uil-calendar-alt' },
  { href: '/gallery', label: 'Gallery', icon: 'uil-images' },
  { href: '/contact', label: 'Contact Us', icon: 'uil-envelope' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <i className="uil uil-star"></i>
          </div>
          <span className={styles.logoText}>Ceylon<span className={styles.logoAccent}>Fest</span></span>
        </Link>

        <div className={`${styles.navLinks} ${mobileOpen ? styles.mobileOpen : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <i className={`uil ${link.icon}`}></i>
              <span>{link.label}</span>
            </Link>
          ))}
          <Link href="/register" className={styles.registerBtn} onClick={() => setMobileOpen(false)}>
            <i className="uil uil-ticket"></i>
            <span>Register Now</span>
          </Link>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`}></span>
        </button>
      </div>
    </nav>
  );
}
