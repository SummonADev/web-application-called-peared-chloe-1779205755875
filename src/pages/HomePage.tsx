import { Link } from 'react-router-dom';
import { EVENTS, EXPERIENCES } from '@/lib/data';

export default function HomePage() {
  const featuredEvents = EVENTS.slice(0, 3);
  const featuredExperiences = EXPERIENCES.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section
        style={{
          background: 'linear-gradient(135deg, var(--color-surface-alt) 0%, var(--color-bg) 100%)',
          padding: 'var(--space-20) var(--space-6)',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: 'var(--space-4)', color: 'var(--color-text)' }}>
            Find your person, in real life.
          </h1>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
            Peared curates dating experiences and events that lead to meaningful, real-world connections — no endless swiping required.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/events"
              style={{
                background: 'var(--color-primary)',
                color: 'var(--color-text-inverse)',
                padding: 'var(--space-3) var(--space-6)',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
              }}
            >
              Browse Events
            </Link>
            <Link
              to="/experiences"
              style={{
                background: 'var(--color-surface)',
                color: 'var(--color-text)',
                padding: 'var(--space-3) var(--space-6)',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                border: '1px solid var(--color-border)',
              }}
            >
              Explore Experiences
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'var(--space-16) var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-8)' }}>
          <h2 style={{ fontSize: 'var(--text-2xl)' }}>Upcoming Events</h2>
          <Link to="/events" style={{ color: 'var(--color-primary)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
            View all →
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
          {featuredEvents.map(event => (
            <Link key={event.id} to={`/events/${event.id}`} style={cardStyle}>
              <img src={event.image} alt={event.title} style={imgStyle} />
              <div style={{ padding: 'var(--space-5)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                  {event.date} · {event.time}
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{event.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{event.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Experiences */}
      <section style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--space-6) var(--space-16)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-8)' }}>
          <h2 style={{ fontSize: 'var(--text-2xl)' }}>Curated Experiences</h2>
          <Link to="/experiences" style={{ color: 'var(--color-primary)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
            View all →
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
          {featuredExperiences.map(exp => (
            <Link key={exp.id} to={`/experiences/${exp.id}`} style={cardStyle}>
              <img src={exp.image} alt={exp.title} style={imgStyle} />
              <div style={{ padding: 'var(--space-5)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                  ★ {exp.rating} · {exp.vendorName}
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{exp.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{exp.shortDescription}</p>
                <div style={{ marginTop: 'var(--space-3)', fontWeight: 600 }}>${exp.price}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  display: 'block',
  background: 'var(--color-surface)',
  borderRadius: 'var(--radius-lg)',
  overflow: 'hidden',
  boxShadow: 'var(--shadow-sm)',
  border: '1px solid var(--color-border-light)',
  transition: 'transform var(--transition-base), box-shadow var(--transition-base)',
};

const imgStyle: React.CSSProperties = {
  width: '100%',
  height: 180,
  objectFit: 'cover',
};
