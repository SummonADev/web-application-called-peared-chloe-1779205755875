import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { events } from '@/lib/data';
import Button from '@/components/ui/Button';

export default function EventConfirmPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === id);
  const [confirmed, setConfirmed] = useState(false);

  if (!event) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Event not found</h2>
        <Link to="/events">Back to Events</Link>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div style={{ maxWidth: '500px', margin: '4rem auto', padding: '2rem', textAlign: 'center' }}>
        <CheckCircle size={64} color="var(--color-success)" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, marginBottom: '1rem' }}>You&apos;re registered!</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>You have successfully registered for <strong>{event.title}</strong>. See you there!</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/events"><Button variant="secondary">Browse More Events</Button></Link>
          <Link to={`/events/${event.id}/connections`}><Button>See Who&apos;s Going</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <Link to={`/events/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem', fontSize: 'var(--text-sm)' }}>
        <ArrowLeft size={16} /> Back to Event
      </Link>

      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '0.5rem' }}>Confirm Registration</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>You are about to register for:</p>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <img src={event.image} alt={event.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-md)', flexShrink: 0 }} />
        <div>
          <h3 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{event.title}</h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{event.date} &bull; {event.location}</p>
          <p style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-primary)', marginTop: '0.25rem' }}>{event.price === 0 ? 'Free' : `$${event.price}`}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
        <Button onClick={() => setConfirmed(true)}>Confirm Registration</Button>
      </div>
    </div>
  );
}
