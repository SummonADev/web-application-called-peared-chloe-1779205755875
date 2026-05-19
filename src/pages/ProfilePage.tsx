import { useState } from 'react';
import { User, Mail, MapPin, Edit2, Save, X } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useLocalStorage } from '@/hooks/useLocalStorage';

type Profile = {
  name: string;
  email: string;
  location: string;
  bio: string;
  avatar: string;
};

const defaultProfile: Profile = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  location: 'San Francisco, CA',
  bio: 'Adventure seeker, coffee lover, and always looking for the next great experience.',
  avatar: 'https://i.pravatar.cc/150?img=10',
};

export default function ProfilePage() {
  const [profile, setProfile] = useLocalStorage<Profile>('peared_profile', defaultProfile);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Profile>(profile);

  const handleSave = () => {
    setProfile(draft);
    setEditing(false);
  };

  const handleCancel = () => {
    setDraft(profile);
    setEditing(false);
  };

  const interests = ['Hiking', 'Coffee', 'Art', 'Travel', 'Food', 'Music'];

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '2rem' }}>My Profile</h1>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '2rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <Avatar src={profile.avatar} alt={profile.name} size="xl" />
          <div style={{ flex: 1 }}>
            {editing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="Name"
                  style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)' }}
                />
                <input
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  placeholder="Email"
                  style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)' }}
                />
                <input
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  placeholder="Location"
                  style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)' }}
                />
                <textarea
                  value={draft.bio}
                  onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                  placeholder="Bio"
                  rows={3}
                  style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', resize: 'vertical' }}
                />
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <Button size="sm" onClick={handleSave}><Save size={14} /> Save</Button>
                  <Button size="sm" variant="ghost" onClick={handleCancel}><X size={14} /> Cancel</Button>
                </div>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: '0.25rem' }}>{profile.name}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                    <Mail size={14} /><span>{profile.email}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                    <MapPin size={14} /><span>{profile.location}</span>
                  </div>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>{profile.bio}</p>
                <Button size="sm" variant="secondary" onClick={() => { setDraft(profile); setEditing(true); }}>
                  <Edit2 size={14} /> Edit Profile
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <User size={16} /> Interests
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {interests.map((interest) => (
            <Badge key={interest} label={interest} variant="primary" />
          ))}
        </div>
      </div>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Stats</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
          {[{ label: 'Events Attended', value: 12 }, { label: 'Connections Made', value: 34 }, { label: 'Experiences Booked', value: 7 }].map((stat) => (
            <div key={stat.label} style={{ padding: '1rem', background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, color: 'var(--color-primary)' }}>{stat.value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
