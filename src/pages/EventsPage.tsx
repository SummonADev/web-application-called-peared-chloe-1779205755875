import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EVENTS } from '@/lib/data';

export default function EventsPage() {
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState<string>('all');

  const allTags = Array.from(new Set(EVENTS.flatMap(e => e.tags)));

  const filtered = EVENTS.filter(e => {
    const matchesQuery =
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.location.toLowerCase().includes(query.toLowerCase());
    const matchesTag = tagFilter === 'all' || e.tags.includes(tagFilter);
    return matchesQuery && matchesTag;
  });

  return (
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'var(--space-12) var(--space-6)' }}>
      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-3)' }}>Upcoming Events</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
        Curated by Peared. Show up, be yourself, meet someone real.
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
        <input
          type="text"
          placeholder="Search events or locations..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{
            flex: '1 1 240px',
            padding: 'var(--space-3) var(--space-4)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-full)',
            background: 'var(--color-surface)',
            outline: 'none',
          }}
        />
        <select
          value={tagFilter}
          onChange={e => setTagFilter(e.target.value)}
          style={{
            padding: 'var(--space-3) var(--space-4)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-full)',
            background: 'var(--color-surface)',
          }}
        >
          <option value="all">All tags</option>
          {allTags.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
        {filtered.map(event => (
          <Link
            key={event.id}
            to={`/events/${event.id}`}
            style={{
              display: 'block',
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--color-border-light)',
            }}
          >
            <img src={event.image} alt={event.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
            <div style={{ padding: 'var(--space-5)' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                {event.date} · {event.time}
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{event.title}</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
                {event.shortDescription}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                {event.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 'var(--text-xs)',
                      background: 'var(--color-surface-alt)',
                      color: 'var(--color-text-secondary)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>{event.location}</span>
                <span style={{ fontWeight: 600 }}>{event.price === 0 ? 'Free' : `$${event.price}`}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
          No events match your filters.
        </p>
      )}
    </div>
  );
}
