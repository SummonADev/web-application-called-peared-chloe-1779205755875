import { useState } from 'react';
import { sampleEvents } from '@/lib/data';
import { Event } from '@/types';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export default function AdminPage() {
  const [events, setEvents] = useState<Event[]>(sampleEvents);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    description: '',
    date: '',
    time: '',
    location: '',
    price: '',
    capacity: '',
    tags: '',
    image: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent: Event = {
      id: String(Date.now()),
      title: form.title,
      shortDescription: form.shortDescription,
      description: form.description,
      date: form.date,
      time: form.time,
      location: form.location,
      price: Number(form.price),
      capacity: Number(form.capacity),
      registered: 0,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      image: form.image || 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
      featured: false,
      category: 'Social',
      hostName: 'Peared Events',
      hostAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    };
    setEvents((prev) => [newEvent, ...prev]);
    setShowForm(false);
    setForm({ title: '', shortDescription: '', description: '', date: '', time: '', location: '', price: '', capacity: '', tags: '', image: '' });
  };

  const handleDelete = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: 4 }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Manage events and platform content.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Event'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem', display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
          {([
            ['title', 'Event Title', 'text'],
            ['shortDescription', 'Short Description', 'text'],
            ['date', 'Date (e.g. Sat, Mar 1)', 'text'],
            ['time', 'Time (e.g. 7:00 PM)', 'text'],
            ['location', 'Location', 'text'],
            ['price', 'Price ($)', 'number'],
            ['capacity', 'Capacity', 'number'],
            ['tags', 'Tags (comma separated)', 'text'],
            ['image', 'Image URL', 'text'],
          ] as [keyof typeof form, string, string][]).map(([key, label, type]) => (
            <label key={key} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.875rem', fontWeight: 600 }}>
              {label}
              <input
                type={type}
                value={form[key]}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', background: 'var(--color-bg)', color: 'var(--color-text)' }}
              />
            </label>
          ))}
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.875rem', fontWeight: 600, gridColumn: '1 / -1' }}>
            Description
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', background: 'var(--color-bg)', color: 'var(--color-text)', resize: 'vertical' }}
            />
          </label>
          <div style={{ gridColumn: '1 / -1' }}>
            <Button type="submit" fullWidth>Create Event</Button>
          </div>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {events.map((event) => (
          <div key={event.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem' }}>
            <img src={event.image} alt={event.title} style={{ width: 64, height: 64, borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontWeight: 700, fontSize: '1rem' }}>{event.title}</span>
                {event.featured && <Badge label="Featured" variant="primary" />}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                {event.date} · {event.location} · ${event.price} · {event.registered}/{event.capacity} registered
              </div>
            </div>
            <Button variant="danger" size="sm" onClick={() => handleDelete(event.id)}>Delete</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
