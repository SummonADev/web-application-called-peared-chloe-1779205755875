import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, Star, ArrowLeft, DollarSign } from 'lucide-react';
import { experiences } from '@/lib/data';
import Avatar from '@/components/ui/Avatar';
import Tag from '@/components/ui/Tag';
import Button from '@/components/ui/Button';

export default function ExperienceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const experience = experiences.find((e) => e.id === id);

  if (!experience) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Experience not found</h2>
        <Link to="/experiences">Back to Experiences</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <Link to="/experiences" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem', fontSize: 'var(--text-sm)' }}>
        <ArrowLeft size={16} /> Back to Experiences
      </Link>

      <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem' }}>
        <img src={experience.image} alt={experience.title} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '2 1 400px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            {experience.tags.map((t) => <Tag key={t} label={t} color="accent" />)}
          </div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '0.75rem' }}>{experience.title}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Avatar src={experience.vendorAvatar} alt={experience.vendorName} size="md" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{experience.vendorName}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Experience Host</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Star size={16} fill="var(--color-warning)" color="var(--color-warning)" />
            <span style={{ fontWeight: 700 }}>{experience.rating}</span>
            <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>({experience.reviewCount} reviews)</span>
          </div>

          <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{experience.description}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <Clock size={16} /><span>{experience.duration}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <MapPin size={16} /><span>{experience.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <DollarSign size={16} /><span>${experience.price} per person</span>
            </div>
          </div>
        </div>

        <div style={{ flex: '1 1 280px' }}>
          <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', position: 'sticky', top: 'calc(var(--nav-height) + 1rem)' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-accent)', marginBottom: '0.5rem' }}>${experience.price}<span style={{ fontSize: 'var(--text-sm)', fontWeight: 400, color: 'var(--color-text-muted)' }}>/person</span></div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>{experience.duration} &bull; {experience.location}</p>
            <Button fullWidth>Book Now</Button>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textAlign: 'center', marginTop: '0.75rem' }}>Free cancellation up to 24 hours before</p>
          </div>
        </div>
      </div>
    </div>
  );
}
