import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, DollarSign, ArrowLeft, Clock } from 'lucide-react';
import { events } from '@/lib/data';
import Button from '@/components/ui/Button';
import Tag from '@/components/ui/Tag';
import Badge from '@/components/ui/Badge';

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Event not found</h2>
        <Link to="/events">Back to Events</Link>
      </div>
    );
  }

  const spotsLeft = event.capacity - event.registered;
  const percentFull = (event.registered / event.capacity) * 100;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <Link to="/events" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem', fontSize: 'var(--text-sm)' }}>
        <ArrowLeft size={16} /> Back to Events
      </Link>

      <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem' }}>
        <img src={event.image} alt={event.title} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '2 1 400px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            {event.tags.map((t) => <Tag key={t} label={t} color="primary" />)}
          </div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '1rem' }}>{event.title}</h1>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{event.description}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <Calendar size={16} /><span>{event.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <Clock size={16} /><span>{event.time}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <MapPin size={16} /><span>{event.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <Users size={16} /><span>{spotsLeft} spots left of {event.capacity}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <DollarSign size={16} /><span>{event.price === 0 ? 'Free' : `$${event.price}`}</span>
            </div>
          </div>
        </div>

        <div style={{ flex: '1 1 280px' }}>
          <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                <span>Capacity</span><span>{event.registered}/{event.capacity}</span>
              </div>
              <div style={{ height: '6px', background: 'var(--color-border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${percentFull}%`, background: 'var(--color-primary)', borderRadius: 'var(--radius-full)' }} />
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '1rem' }}>
              {event.price === 0 ? 'Free' : `$${event.price}`}
            </div>
            <Badge label={spotsLeft > 0 ? 'Available' : 'Sold Out'} variant={spotsLeft > 0 ? 'success' : 'danger'} />
            <div style={{ marginTop: '1.5rem' }}>
              {spotsLeft > 0 ? (
                <Link to={`/events/${event.id}/confirm`}>
                  <Button fullWidth>Register Now</Button>
                </Link>
              ) : (
                <Button fullWidth disabled>Sold Out</Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
