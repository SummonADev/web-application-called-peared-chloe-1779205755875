import { useState } from 'react';
import { Store, Star, DollarSign, Users, Plus } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { experiences as initialExperiences } from '@/lib/data';
import { Experience } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function VendorPage() {
  const [vendorExperiences, setVendorExperiences] = useLocalStorage<Experience[]>('peared_vendor_experiences', initialExperiences.slice(0, 3));
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDuration, setNewDuration] = useState('');
  const [newLocation, setNewLocation] = useState('');

  const totalRevenue = vendorExperiences.reduce((sum, e) => sum + e.price * 10, 0);
  const avgRating = vendorExperiences.length > 0
    ? (vendorExperiences.reduce((sum, e) => sum + e.rating, 0) / vendorExperiences.length).toFixed(1)
    : '0.0';

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    const newExp: Experience = {
      id: Date.now().toString(),
      title: newTitle,
      shortDescription: 'A new experience.',
      description: 'A new experience added by the vendor.',
      vendorName: 'My Business',
      vendorAvatar: 'https://i.pravatar.cc/100?img=60',
      price: parseFloat(newPrice) || 0,
      duration: newDuration || '1 hour',
      location: newLocation || 'TBD',
      rating: 0,
      reviewCount: 0,
      tags: ['New'],
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
      featured: false,
    };
    setVendorExperiences([...vendorExperiences, newExp]);
    setNewTitle('');
    setNewPrice('');
    setNewDuration('');
    setNewLocation('');
    setShowForm(false);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Store size={28} /> Vendor Dashboard
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>Manage your experiences and track performance</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}><Plus size={16} /> Add Experience</Button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { icon: <Store size={20} />, label: 'Listed Experiences', value: vendorExperiences.length },
          { icon: <DollarSign size={20} />, label: 'Est. Revenue', value: `$${totalRevenue.toLocaleString()}` },
          { icon: <Star size={20} />, label: 'Avg Rating', value: avgRating },
          { icon: <Users size={20} />, label: 'Total Bookings', value: vendorExperiences.length * 10 },
        ].map((stat) => (
          <div key={stat.label} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
            <div style={{ color: 'var(--color-accent)', marginBottom: '0.5rem' }}>{stat.icon}</div>
            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>{stat.value}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>New Experience</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <input placeholder="Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)', gridColumn: '1 / -1' }} />
            <input placeholder="Price ($)" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} type="number" style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }} />
            <input placeholder="Duration" value={newDuration} onChange={(e) => setNewDuration(e.target.value)} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }} />
            <input placeholder="Location" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)', gridColumn: '1 / -1' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <Button size="sm" onClick={handleAdd}>Save Experience</Button>
            <Button size="sm" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--color-surface-alt)', borderBottom: '1px solid var(--color-border-light)' }}>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Experience</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Price</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Rating</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-secondary)' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {vendorExperiences.map((exp, idx) => (
              <tr key={exp.id} style={{ borderBottom: idx < vendorExperiences.length - 1 ? '1px solid var(--color-border-light)' : 'none' }}>
                <td style={{ padding: '0.875rem 1rem' }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{exp.title}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{exp.duration} &bull; {exp.location}</div>
                </td>
                <td style={{ padding: '0.875rem 1rem', fontSize: 'var(--text-sm)', fontWeight: 600 }}>${exp.price}</td>
                <td style={{ padding: '0.875rem 1rem', fontSize: 'var(--text-sm)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Star size={13} fill="var(--color-warning)" color="var(--color-warning)" />
                    {exp.rating > 0 ? exp.rating : 'No reviews'}
                  </span>
                </td>
                <td style={{ padding: '0.875rem 1rem' }}>
                  <Badge label="Active" variant="success" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
