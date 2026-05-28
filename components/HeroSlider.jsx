'use client';
import { useState, useEffect } from 'react';
import styles from './HeroSlider.module.css';

const images = [
  '/images/events/perahera.png',
  '/images/events/vesak.png',
  '/images/events/tech_summit.png',
  '/images/events/cricket.png',
  '/images/gallery/music_festival.png',
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.sliderContainer}>
      {images.map((img, idx) => (
        <div
          key={img}
          className={`${styles.slide} ${idx === currentIndex ? styles.active : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
      <div className={styles.overlay} />
    </div>
  );
}
