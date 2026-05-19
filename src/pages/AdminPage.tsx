import { useState } from 'react';
import { events as initialEvents } from '@/lib/data';
import { Event } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Trash2, Plus } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function AdminPage() {
  const [managedEvents, setManagedEvents] = useLocalStorage<Event[]>('peared_admin_events', initialEvents);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const handleDelete = (id: string) => {
    setManagedEvents(managedEvents.filter((e) => e.id !== id));
  };

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    const newEvent: Event = {
      id: Date.now().toString(),
      title: newTitle,
      shortDescription: 'New event added via admin.',
      description: 'New event added via admin.',
      date: newDate || 'TBD',
      time: 'TBD',
      location: newLocation || 'TBD',
      price: parseFloat(newPrice) || 0,
      capacity: 50,
      registered: 0,
      tags: ['New'],
      image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=80',
      featured: false,
    };
    setManagedEvents([...managedEvents, newEvent]);
    setNewTitle('');
    setNewDate('');
    setNewLocation('');
    setNewPrice('');
    setShowForm(false);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>Manage events and platform content</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}><Plus size={16} /> Add Event</Button>
      </div>

      {showForm && (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>New Event</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <input placeholder="Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)', gridColumn: '1 / -1' }} />
            <input placeholder="Date" value={newDate} onChange={(e) => setNewDate(e.target.value)} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }} />
            <input placeholder="Location" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }} />
            <input placeholder="Price" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }} type="number" />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <Button size="sm" onClick={handleAdd}>Save Event</Button>
            <Button size="sm" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--color-surface-alt)', borderBottom: '1px solid var(--color-border-light)' }}>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Event</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Date</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Price</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Status</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {managedEvents.map((event, idx) => (
              <tr key={event.id} style={{ borderBottom: idx < managedEvents.length - 1 ? '1px solid var(--color-border-light)' : 'none' }}>
                <td style={{ padding: '0.875rem 1rem' }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{event.title}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{event.location}</div>
                </td>
                <td style={{ padding: '0.875rem 1rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{event.date}</td>
                <td style={{ padding: '0.875rem 1rem', fontSize: 'var(--text-sm)', fontWeight: 600 }}>{event.price === 0 ? 'Free' : `$${event.price}`}</td>
                <td style={{ padding: '0.875rem 1rem' }}>
                  <Badge label={event.registered < event.capacity ? 'Active' : 'Full'} variant={event.registered < event.capacity ? 'success' : 'warning'} />
                </td>
                <td style={{ padding: '0.875rem 1rem', textAlign: 'right' }}>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(event.id)}><Trash2 size={13} /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
