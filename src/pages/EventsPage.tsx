import { useState } from 'react';
import { Search } from 'lucide-react';
import { sampleEvents } from '@/lib/data';
import EventCard from '@/components/events/EventCard';
import EmptyState from '@/components/ui/EmptyState';
import styles from '@/pages/EventsPage.module.css';

const CATEGORIES = ['All', 'Social', 'Art', 'Food', 'Music', 'Outdoors'];

export default function EventsPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = sampleEvents.filter((e) => {
    const matchQ = e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.shortDescription.toLowerCase().includes(query.toLowerCase());
    const matchCat = activeCategory === 'All' || e.category === activeCategory;
    return matchQ && matchCat;
  });

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>Discover Events Near You</h1>
        <p className={styles.heroSub}>Find meaningful social experiences and make new connections</p>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="Search events..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.inner}>
        <div className={styles.filters}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No events found"
            description="Try adjusting your search or filters"
          />
        ) : (
          <div className={styles.grid}>
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
