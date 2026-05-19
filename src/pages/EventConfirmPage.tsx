import { Link, useParams } from 'react-router-dom';
import { EVENTS } from '@/lib/data';

export default function EventConfirmPage() {
  const { id } = useParams();
  const event = EVENTS.find(e => e.id === id);

  if (!event) return <div style={{ padding: 'var(--space-12)', textAlign: 'center' }}>Event not found</div>;

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-16) var(--space-6)', textAlign: 'center' }}>
      <div style={{ fontSize: 64, marginBottom: 'var(--space-4)' }}>🎉</div>
      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-3)' }}>You're in!</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)', fontSize: 'var(--text-md)' }}>
        Your spot for <strong>{event.title}</strong> on {event.date} at {event.time} is confirmed.
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          style={{
            background: 'var(--color-primary)',
            color: 'var(--color-text-inverse)',
            padding: 'var(--space-3) var(--space-6)',
            borderRadius: 'var(--radius-full)',
            fontWeight: 600,
          }}
        >
          Add to calendar
        </button>
        <Link
          to={`/events/${event.id}/connections`}
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text)',
            padding: 'var(--space-3) var(--space-6)',
            borderRadius: 'var(--radius-full)',
            fontWeight: 600,
          }}
        >
          Meet the attendees
        </Link>
      </div>
    </div>
  );
}
