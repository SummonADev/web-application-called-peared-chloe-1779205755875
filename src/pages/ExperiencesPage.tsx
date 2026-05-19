import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EXPERIENCES } from '@/lib/data';

export default function ExperiencesPage() {
  const [query, setQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(200);

  const filtered = EXPERIENCES.filter(
    e =>
      (e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.vendorName.toLowerCase().includes(query.toLowerCase())) &&
      e.price <= maxPrice
  );

  return (
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'var(--space-12) var(--space-6)' }}>
      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-3)' }}>Curated Experiences</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
        Hand-picked experiences from approved vendors. Perfect for a first date or a new adventure.
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', marginBottom: 'var(--space-8)', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search experiences or vendors..."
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
        <label style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          Max ${maxPrice}
          <input type="range" min={0} max={200} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
        {filtered.map(exp => (
          <Link
            key={exp.id}
            to={`/experiences/${exp.id}`}
            style={{
              display: 'block',
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--color-border-light)',
            }}
          >
            <img src={exp.image} alt={exp.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
            <div style={{ padding: 'var(--space-5)' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                ★ {exp.rating} ({exp.reviewCount}) · {exp.vendorName}
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{exp.title}</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
                {exp.shortDescription}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                {exp.tags.map(tag => (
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
                <span style={{ color: 'var(--color-text-muted)' }}>{exp.duration}</span>
                <span style={{ fontWeight: 600 }}>${exp.price}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
