import { useState } from 'react';
import { sampleExperiences } from '@/lib/data';
import { Experience } from '@/types';
import Button from '@/components/ui/Button';
import StarRating from '@/components/ui/StarRating';

export default function VendorPage() {
  const [experiences, setExperiences] = useState<Experience[]>(sampleExperiences);
  const [form, setForm] = useState({
    title: '',
    price: '',
    duration: '',
    location: '',
    description: '',
    category: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newExp: Experience = {
      id: Date.now().toString(),
      title: form.title,
      shortDescription: form.description,
      description: form.description,
      price: Number(form.price),
      duration: form.duration,
      location: form.location,
      image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80',
      vendorName: 'My Business',
      vendorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      rating: 0,
      reviewCount: 0,
      tags: [form.category],
      category: form.category,
    };
    setExperiences([...experiences, newExp]);
    setForm({ title: '', price: '', duration: '', location: '', description: '', category: '' });
  }

  function handleDelete(id: string) {
    setExperiences(experiences.filter((e) => e.id !== id));
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Vendor Dashboard</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>Manage your experiences and reach new customers.</p>

      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>Add New Experience</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {(['title', 'price', 'duration', 'location', 'category'] as const).map((field) => (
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
            <Button type="submit" variant="primary">List Experience</Button>
          </div>
        </form>
      </section>

      <section>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>Your Experiences ({experiences.length})</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {experiences.map((exp) => (
            <div key={exp.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: 12 }}>
              <img src={exp.image} alt={exp.title} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{exp.title}</div>
                <StarRating rating={exp.rating} reviewCount={exp.reviewCount} />
                <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>${exp.price} · {exp.duration} · {exp.location}</div>
              </div>
              <Button variant="danger" size="sm" onClick={() => handleDelete(exp.id)}>Remove</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
