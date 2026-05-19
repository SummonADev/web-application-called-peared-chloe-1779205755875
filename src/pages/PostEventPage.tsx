import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { events } from '@/lib/data';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';

const mockAttendees = [
  { id: '1', name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/100?img=1', bio: 'Loves hiking and coffee chats.' },
  { id: '2', name: 'Maria Garcia', avatar: 'https://i.pravatar.cc/100?img=2', bio: 'Foodie and weekend explorer.' },
  { id: '3', name: 'Sam Lee', avatar: 'https://i.pravatar.cc/100?img=3', bio: 'Tech enthusiast and amateur chef.' },
  { id: '4', name: 'Jordan Kim', avatar: 'https://i.pravatar.cc/100?img=4', bio: 'Artist, traveller, dog person.' },
  { id: '5', name: 'Taylor Brown', avatar: 'https://i.pravatar.cc/100?img=5', bio: 'Runner and yoga instructor.' },
  { id: '6', name: 'Casey White', avatar: 'https://i.pravatar.cc/100?img=6', bio: 'Bookworm and film buff.' },
];

export default function PostEventPage() {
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

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <Link to={`/events/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem', fontSize: 'var(--text-sm)' }}>
        <ArrowLeft size={16} /> Back to Event
      </Link>

      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '0.5rem' }}>Who&apos;s Going</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>Connect with other attendees of <strong>{event.title}</strong></p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
        {mockAttendees.map((attendee) => (
          <div key={attendee.id} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem' }}>
            <Avatar src={attendee.avatar} alt={attendee.name} size="lg" />
            <h3 style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{attendee.name}</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{attendee.bio}</p>
            <Link to="/messages">
              <Button size="sm" variant="secondary">
                <MessageCircle size={14} /> Message
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
