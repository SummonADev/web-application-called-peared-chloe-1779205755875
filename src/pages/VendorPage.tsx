import { useState } from 'react';
import { sampleExperiences } from '@/lib/data';
import { Experience } from '@/types';
import Button from '@/components/ui/Button';
import StarRating from '@/components/ui/StarRating';

export default function VendorPage() {
  const [experiences, setExperiences] = useState<Experience[]>(sampleExperiences);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    shortDescription: '',
    description: '',
    vendorName: '',
    vendorAvatar: '',
    price: '',
    duration: '',
    location: '',
    tags: '',
    image: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newExperience: Experience = {
      id: String(Date.now()),
      title: form.title,
      shortDescription: form.shortDescription,
      description: form.description,
      vendorName: form.vendorName || 'Vendor',
      vendorAvatar: form.vendorAvatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      price: Number(form.price),
      duration: form.duration,
      location: form.location,
      rating: 5.0,
      reviewCount: 0,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      image: form.image || 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
      category: 'Social',
    };
    setExperiences((prev) => [newExperience, ...prev]);
    setShowForm(false);
    setForm({ title: '', shortDescription: '', description: '', vendorName: '', vendorAvatar: '', price: '', duration: '', location: '', tags: '', image: '' });
  };

  const handleDelete = (id: string) => {
    setExperiences((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: 4 }}>Vendor Dashboard</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Manage your experiences and offerings.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Experience'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem', display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
          {([
            ['title', 'Experience Title', 'text'],
            ['shortDescription', 'Short Description', 'text'],
            ['vendorName', 'Vendor Name', 'text'],
            ['price', 'Price ($)', 'number'],
            ['duration', 'Duration (e.g. 2 hours)', 'text'],
            ['location', 'Location', 'text'],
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
            <Button type="submit" fullWidth>List Experience</Button>
          </div>
        </form>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {experiences.map((exp) => (
          <div key={exp.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem' }}>
            <img src={exp.image} alt={exp.title} style={{ width: 64, height: 64, borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>{exp.title}</div>
              <StarRating rating={exp.rating} reviewCount={exp.reviewCount} />
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                {exp.duration} · {exp.location} · ${exp.price}
              </div>
            </div>
            <Button variant="danger" size="sm" onClick={() => handleDelete(exp.id)}>Delete</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
