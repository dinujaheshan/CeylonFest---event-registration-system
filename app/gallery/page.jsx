'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

const galleryItems = [
  {
    id: 1,
    title: 'Kandy Esala Perahera',
    category: 'Cultural',
    icon: 'uil-flower',
    color: '#7B3FD4',
    description: 'The grand procession of the Sacred Tooth Relic through the streets of Kandy',
    tags: ['Cultural', 'Kandy', 'UNESCO'],
    imageUrl: '/images/events/perahera.png',
  },
  {
    id: 2,
    title: 'Vesak Festival of Lights',
    category: 'Religious',
    icon: 'uil-moon',
    color: '#F5A623',
    description: 'Millions of lanterns illuminate Sri Lanka during the Vesak full moon celebration',
    tags: ['Religious', 'Colombo', 'Festival'],
    imageUrl: '/images/events/vesak.png',
  },
  {
    id: 3,
    title: 'Sri Lanka Cricket Match',
    category: 'Sports',
    icon: 'uil-football',
    color: '#2ECC71',
    description: 'High-voltage cricket action at the iconic R. Premadasa Stadium',
    tags: ['Sports', 'Cricket', 'Colombo'],
    imageUrl: '/images/events/cricket.png',
  },
  {
    id: 4,
    title: 'Colombo Music Festival',
    category: 'Music',
    icon: 'uil-music',
    color: '#FF6B2B',
    description: 'Celebrating the vibrant music scene of Sri Lanka with top local and international artists',
    tags: ['Music', 'Colombo', 'Concert'],
    imageUrl: '/images/gallery/music_festival.png',
  },
  {
    id: 5,
    title: 'Tech Summit 2026',
    category: 'Technology',
    icon: 'uil-laptop',
    color: '#63B3ED',
    description: 'Sri Lanka\'s premier technology conference bringing together innovators and entrepreneurs',
    tags: ['Technology', 'Innovation', 'Summit'],
    imageUrl: '/images/events/tech_summit.png',
  },
  {
    id: 6,
    title: 'Galle Literary Festival',
    category: 'Cultural',
    icon: 'uil-book-open',
    color: '#A855F7',
    description: 'An internationally acclaimed celebration of literature set in the historic Galle Fort',
    tags: ['Cultural', 'Galle', 'Literature'],
    imageUrl: '/images/events/galle_literary.png',
  },
  {
    id: 7,
    title: 'Sri Lanka Food Expo',
    category: 'Food',
    icon: 'uil-restaurant',
    color: '#EC4899',
    description: 'A mouthwatering journey through the authentic flavors of Sri Lankan cuisine',
    tags: ['Food', 'Culinary', 'Colombo'],
    imageUrl: '/images/events/food_festival.png',
  },
  {
    id: 8,
    title: 'Diwali Celebrations',
    category: 'Religious',
    icon: 'uil-moon',
    color: '#F5A623',
    description: 'The festival of lights celebrated with spectacular fireworks and cultural programs',
    tags: ['Religious', 'Diwali', 'Festival'],
    imageUrl: '/images/gallery/diwali.png',
  },
  {
    id: 9,
    title: 'Colombo Art Walk',
    category: 'Cultural',
    icon: 'uil-palette',
    color: '#EC4899',
    description: 'Exploring the vibrant street art and contemporary gallery scenes across Colombo',
    tags: ['Art', 'Colombo', 'Cultural'],
    imageUrl: '/images/gallery/art_walk.png',
  },
];

const allCategories = ['All', 'Cultural', 'Religious', 'Sports', 'Music', 'Technology', 'Food'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <main>
      <Navbar />

      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.headerOrb}></div>
        <div className={styles.headerContent}>
          <div className="section-tag">Gallery</div>
          <h1 className={styles.pageTitle}>
            Event <span className="gradient-text">Highlights</span>
          </h1>
          <p className={styles.pageSubtitle}>
            Explore memorable moments from Sri Lanka&apos;s most celebrated events and festivals
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Category Filter */}
          <div className={styles.filterTabs}>
            {allCategories.map(cat => (
              <button
                key={cat}
                className={`${styles.filterTab} ${activeCategory === cat ? styles.activeTab : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className={styles.count}>
            <i className="uil uil-images"></i> {filtered.length} item{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Gallery Grid */}
          <div className={styles.galleryGrid}>
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className={styles.galleryCard}
                style={{ animationDelay: `${idx * 80}ms` }}
                onClick={() => setSelectedItem(item)}
              >
                <div className={styles.cardVisual} style={{ '--card-color': item.color }}>
                  {item.imageUrl ? (
                    <>
                      <img src={item.imageUrl} alt={item.title} className={styles.cardImage} />
                      <div className={styles.cardIconBadge} style={{ '--card-color': item.color }}>
                        <i className={`uil ${item.icon}`}></i>
                      </div>
                    </>
                  ) : (
                    <div className={styles.cardIconWrap}>
                      <i className={`uil ${item.icon}`}></i>
                    </div>
                  )}
                  <div className={styles.cardOverlay}>
                    <span className={styles.viewBtn}>
                      <i className="uil uil-expand-arrows-alt"></i>
                      View Details
                    </span>
                  </div>
                </div>
                <div className={styles.cardInfo}>
                  <div className={styles.cardCategory} style={{ '--card-color': item.color }}>
                    <i className={`uil ${item.icon}`}></i>
                    {item.category}
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                  <div className={styles.cardTags}>
                    {item.tags.map(tag => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className={styles.lightboxOverlay} onClick={() => setSelectedItem(null)}>
          <div className={styles.lightbox} onClick={e => e.stopPropagation()}>
            <button className={styles.lightboxClose} onClick={() => setSelectedItem(null)}>
              <i className="uil uil-times"></i>
            </button>
            <div className={styles.lightboxVisual} style={{ '--card-color': selectedItem.color }}>
              {selectedItem.imageUrl ? (
                <img src={selectedItem.imageUrl} alt={selectedItem.title} className={styles.lightboxImage} />
              ) : (
                <div className={styles.lightboxIcon}>
                  <i className={`uil ${selectedItem.icon}`}></i>
                </div>
              )}
            </div>
            <div className={styles.lightboxContent}>
              <div className={styles.cardCategory} style={{ '--card-color': selectedItem.color }}>
                <i className={`uil ${selectedItem.icon}`}></i>
                {selectedItem.category}
              </div>
              <h2 className={styles.lightboxTitle}>{selectedItem.title}</h2>
              <p className={styles.lightboxDesc}>{selectedItem.description}</p>
              <div className={styles.cardTags}>
                {selectedItem.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
