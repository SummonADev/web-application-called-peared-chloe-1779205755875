import { useState } from 'react';
import { Search } from 'lucide-react';
import ExperienceCard from '@/components/experiences/ExperienceCard';
import { experiences } from '@/lib/data';

export default function ExperiencesPage() {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('All');

  const allTags = ['All', ...Array.from(new Set(experiences.flatMap((e) => e.tags)))];

  const filtered = experiences.filter((exp) => {
    const matchesQuery =
      exp.title.toLowerCase().includes(query.toLowerCase()) ||
      exp.shortDescription.toLowerCase().includes(query.toLowerCase());
    const matchesTag = activeTag === 'All' || exp.tags.includes(activeTag);
    return matchesQuery && matchesTag;
  });

  return (
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '0.5rem' }}>Experiences</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Curated activities to help you connect with others</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 280px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
          <input
            type="text"
            placeholder="Search experiences..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: '100%', paddingLeft: '2.5rem', paddingRight: '1rem', paddingTop: '0.625rem', paddingBottom: '0.625rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)', background: 'var(--color-surface)', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{ padding: '0.375rem 1rem', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-sm)', fontWeight: 600, border: '1px solid', borderColor: activeTag === tag ? 'var(--color-accent)' : 'var(--color-border)', background: activeTag === tag ? 'var(--color-accent)' : 'transparent', color: activeTag === tag ? 'white' : 'var(--color-text-secondary)', cursor: 'pointer', transition: 'all 0.15s' }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--color-text-secondary)' }}>
          <p>No experiences match your search.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {filtered.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      )}
    </div>
  );
}
