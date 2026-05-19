import { useParams, Link, useNavigate } from 'react-router-dom';
import { EVENTS } from '@/lib/data';

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = EVENTS.find(e => e.id === id);

  if (!event) {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-16) var(--space-6)', textAlign: 'center' }}>
        <h2>Event not found</h2>
        <Link to="/events" style={{ color: 'var(--color-primary)' }}>← Back to events</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'var(--space-8) var(--space-6)' }}>
      <Link to="/events" style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>← Back to events</Link>

      <img
        src={event.image}
        alt={event.title}
        style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginTop: 'var(--space-4)' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-10)', marginTop: 'var(--space-8)' }}>
        <div>
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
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
          <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-3)' }}>{event.title}</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)', lineHeight: 1.7 }}>{event.description}</p>

          <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-3)' }}>Hosted by</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
            <img src={event.hostAvatar} alt={event.hostName} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
            <div style={{ fontWeight: 600 }}>{event.hostName}</div>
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
          <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
            {event.price === 0 ? 'Free' : `$${event.price}`}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
            <div><strong style={{ color: 'var(--color-text)' }}>📅 When:</strong> {event.date} at {event.time}</div>
            <div><strong style={{ color: 'var(--color-text)' }}>📍 Where:</strong> {event.location}</div>
            <div><strong style={{ color: 'var(--color-text)' }}>👥 Capacity:</strong> {event.registered} / {event.capacity} registered</div>
          </div>
          <button
            onClick={() => navigate(`/events/${event.id}/confirm`)}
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
            Register
          </button>
          <Link
            to={`/events/${event.id}/connections`}
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: 'var(--space-3)',
              color: 'var(--color-primary)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
            }}
          >
            View attendees →
          </Link>
        </aside>
      </div>
    </div>
  );
}
