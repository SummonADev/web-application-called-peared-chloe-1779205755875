import { useState } from 'react';
import { sampleEvents } from '@/lib/data';
import { Event } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import styles from '@/pages/EventsPage.module.css';

export default function AdminPage() {
  const [events, setEvents] = useState<Event[]>(sampleEvents);
  const [form, setForm] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    price: '',
    capacity: '',
    category: '',
    description: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleAddEvent(e: React.FormEvent) {
    e.preventDefault();
    const newEvent: Event = {
      id: Date.now().toString(),
      title: form.title,
      shortDescription: form.description,
      description: form.description,
      date: form.date,
      time: form.time,
      location: form.location,
      price: Number(form.price),
      capacity: Number(form.capacity),
      registered: 0,
      image: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=800&q=80',
      tags: [form.category],
      category: form.category,
      featured: false,
    };
    setEvents([...events, newEvent]);
    setForm({ title: '', date: '', time: '', location: '', price: '', capacity: '', category: '', description: '' });
  }

  function handleDelete(id: string) {
    setEvents(events.filter((e) => e.id !== id));
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem' }}>Admin Panel</h1>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>Add New Event</h2>
        <form onSubmit={handleAddEvent} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {(['title', 'date', 'time', 'location', 'price', 'capacity', 'category'] as const).map((field) => (
            <input
              key={field}
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={handleChange}
              required
              style={{ padding: '0.6rem', borderRadius: 8, border: '1px solid #ddd', fontSize: 14 }}
            />
          ))}
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            style={{ padding: '0.6rem', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, gridColumn: '1/-1' }}
          />
          <div style={{ gridColumn: '1/-1' }}>
            <Button type="submit" variant="primary">Add Event</Button>
          </div>
        </form>
      </section>

      <section>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>All Events ({events.length})</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
              <th style={{ padding: '0.5rem' }}>Title</th>
              <th style={{ padding: '0.5rem' }}>Date</th>
              <th style={{ padding: '0.5rem' }}>Category</th>
              <th style={{ padding: '0.5rem' }}>Status</th>
              <th style={{ padding: '0.5rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '0.5rem' }}>{event.title}</td>
                <td style={{ padding: '0.5rem' }}>{event.date}</td>
                <td style={{ padding: '0.5rem' }}>{event.category}</td>
                <td style={{ padding: '0.5rem' }}>
                  {event.featured && <Badge label="Featured" variant="primary" />}
                </td>
                <td style={{ padding: '0.5rem' }}>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(event.id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
