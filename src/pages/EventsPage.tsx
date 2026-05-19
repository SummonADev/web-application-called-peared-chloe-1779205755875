import { useState } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import EventCard from '@/components/events/EventCard';
import Tag from '@/components/ui/Tag';
import EmptyState from '@/components/ui/EmptyState';
import { EVENTS } from '@/lib/data';
import { Event } from '@/types';
import styles from '@/pages/EventsPage.module.css';

const CATEGORIES = ['All', 'outdoor', 'indoor', 'creative', 'wellness', 'food', 'adventure', 'cultural', 'social'];

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [maxPrice, setMaxPrice] = useState(200);

  const filtered: Event[] = EVENTS.filter((e) => {
    const matchSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || e.category === activeCategory;
    const matchPrice = e.price <= maxPrice;
    return matchSearch && matchCat && matchPrice;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'spots') return (a.capacity - a.registered) - (b.capacity - b.registered);
    return a.date.localeCompare(b.date);
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <h1>Upcoming Events</h1>
          <p>Discover curated real-life experiences designed for meaningful connections</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search events by name or location..."
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.sortWrap}>
            <SlidersHorizontal size={16} />
            <select
              value={sortBy}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value)}
              className={styles.select}
            >
              <option value="date">Sort by Date</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="spots">Spots Available</option>
            </select>
          </div>
        </div>

        <div className={styles.filterRow}>
          <Filter size={14} />
          <div className={styles.categories}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`${styles.catBtn} ${activeCategory === cat ? styles.catActive : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className={styles.priceFilter}>
            <label>Max ${maxPrice}</label>
            <input
              type="range"
              min={0}
              max={200}
              value={maxPrice}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMaxPrice(Number(e.target.value))}
              className={styles.range}
            />
          </div>
        </div>

        <div className={styles.resultsMeta}>
          <span>{filtered.length} events found</span>
          {activeCategory !== 'All' && (
            <Tag label={activeCategory} color="primary" />
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Search size={40} />}
            title="No events found"
            description="Try adjusting your filters or search query."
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
