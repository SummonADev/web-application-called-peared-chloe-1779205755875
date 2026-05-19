import { useParams, Link } from 'react-router-dom';
import { EXPERIENCES } from '@/lib/data';

export default function ExperienceDetailPage() {
  const { id } = useParams();
  const exp = EXPERIENCES.find(e => e.id === id);

  if (!exp) {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-16) var(--space-6)', textAlign: 'center' }}>
        <h2>Experience not found</h2>
        <Link to="/experiences" style={{ color: 'var(--color-primary)' }}>← Back to experiences</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'var(--space-8) var(--space-6)' }}>
      <Link to="/experiences" style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>← Back to experiences</Link>

      <img
        src={exp.image}
        alt={exp.title}
        style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginTop: 'var(--space-4)' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-10)', marginTop: 'var(--space-8)' }}>
        <div>
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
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
          <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-3)' }}>{exp.title}</h1>
          <div style={{ color: 'var(--color-accent)', fontWeight: 600, marginBottom: 'var(--space-5)' }}>
            ★ {exp.rating} · {exp.reviewCount} reviews
          </div>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)', lineHeight: 1.7 }}>{exp.description}</p>

          <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-3)' }}>Vendor</h3>
          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start', marginBottom: 'var(--space-6)' }}>
            <img src={exp.vendorAvatar} alt={exp.vendorName} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <div style={{ fontWeight: 600 }}>{exp.vendorName}</div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{exp.vendorBio}</p>
            </div>
          </div>
        </div>

        <aside
          style={{
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            padding: 'var(--space-6)',
            height: 'fit-content',
            position: 'sticky',
            top: 'calc(var(--nav-height) + 16px)',
          }}
        >
          <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>${exp.price}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
            <div><strong style={{ color: 'var(--color-text)' }}>⏱ Duration:</strong> {exp.duration}</div>
            <div><strong style={{ color: 'var(--color-text)' }}>📍 Location:</strong> {exp.location}</div>
          </div>
          <button
            style={{
              width: '100%',
              background: 'var(--color-primary)',
              color: 'var(--color-text-inverse)',
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-full)',
              fontWeight: 600,
              fontSize: 'var(--text-base)',
            }}
          >
            Book experience
          </button>
        </aside>
      </div>
    </div>
  );
}
