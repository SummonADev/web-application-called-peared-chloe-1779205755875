import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { EVENTS } from '@/lib/data';

const MOCK_ATTENDEES = [
  { id: 'a1', name: 'Maya', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', bio: 'Loves pottery and rainy mornings.' },
  { id: 'a2', name: 'Daniel', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200', bio: 'Trail runner and amateur baker.' },
  { id: 'a3', name: 'Priya', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200', bio: 'Bookworm in search of a hiking buddy.' },
  { id: 'a4', name: 'Jordan', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', bio: 'Live music, dog parks, deep talks.' },
  { id: 'a5', name: 'Sofia', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200', bio: 'Wine and watercolors.' },
  { id: 'a6', name: 'Theo', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200', bio: 'Coffee snob, board game enthusiast.' },
];

export default function PostEventPage() {
  const { id } = useParams();
  const event = EVENTS.find(e => e.id === id);
  const [requested, setRequested] = useState<Set<string>>(new Set());

  const toggleRequest = (aid: string) => {
    setRequested(prev => {
      const next = new Set(prev);
      if (next.has(aid)) next.delete(aid);
      else next.add(aid);
      return next;
    });
  };

  return (
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'var(--space-12) var(--space-6)' }}>
      <Link to={`/events/${id}`} style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>← Back to event</Link>
      <h1 style={{ fontSize: 'var(--text-3xl)', marginTop: 'var(--space-4)', marginBottom: 'var(--space-3)' }}>
        {event ? `Attendees of ${event.title}` : 'Attendees'}
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
        Recognize someone from the event? Send them a connection request to keep the conversation going.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--space-5)' }}>
        {MOCK_ATTENDEES.map(a => (
          <div
            key={a.id}
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-5)',
              textAlign: 'center',
            }}
          >
            <img src={a.avatar} alt={a.name} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', margin: '0 auto var(--space-3)' }} />
            <h3 style={{ fontSize: 'var(--text-md)', marginBottom: 'var(--space-1)' }}>{a.name}</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>{a.bio}</p>
            <button
              onClick={() => toggleRequest(a.id)}
              style={{
                width: '100%',
                background: requested.has(a.id) ? 'var(--color-surface-alt)' : 'var(--color-primary)',
                color: requested.has(a.id) ? 'var(--color-text)' : 'var(--color-text-inverse)',
                padding: 'var(--space-2) var(--space-4)',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
              }}
            >
              {requested.has(a.id) ? 'Requested ✓' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
