import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, Clock, DollarSign, ArrowLeft } from 'lucide-react';
import { sampleEvents } from '@/lib/data';
import Button from '@/components/ui/Button';
import Tag from '@/components/ui/Tag';
import Badge from '@/components/ui/Badge';

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const event = sampleEvents.find((e) => e.id === id);

  if (!event) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2>Event not found</h2>
        <Button onClick={() => navigate('/events')}>Back to Events</Button>
      </div>
    );
  }

  const spotsLeft = event.capacity - event.registered;
  const percentFull = (event.registered / event.capacity) * 100;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1rem' }}>
      <button
        onClick={() => navigate(-1)}
        style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: '#666', fontSize: 14 }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <img
        src={event.image}
        alt={event.title}
        style={{ width: '100%', height: 360, objectFit: 'cover', borderRadius: 16, marginBottom: '1.5rem' }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: '1rem' }}>
        {event.tags.map((t) => <Tag key={t} label={t} color="primary" />)}
        {event.featured && <Badge label="Featured" variant="primary" />}
      </div>

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>{event.title}</h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', color: '#666', fontSize: 14 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Calendar size={16} /><span>{event.date}</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Clock size={16} /><span>{event.time}</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <MapPin size={16} /><span>{event.location}</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <DollarSign size={16} /><span>{event.price === 0 ? 'Free' : `$${event.price}`}</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Users size={16} /><span>{spotsLeft} spots left ({Math.round(percentFull)}% full)</span>
        </span>
      </div>

      <p style={{ fontSize: 16, lineHeight: 1.7, color: '#444', marginBottom: '2rem' }}>{event.description}</p>

      <Button size="lg" onClick={() => navigate(`/events/${event.id}/confirm`)}>
        Reserve Your Spot — {event.price === 0 ? 'Free' : `$${event.price}`}
      </Button>
    </div>
  );
}
