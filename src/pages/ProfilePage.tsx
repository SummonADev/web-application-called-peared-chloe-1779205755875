export default function ProfilePage() {
  const user = {
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop',
    bio: 'Hiker, home cook, and lover of late-night bookstores. Looking for someone who makes ordinary days feel a little brighter.',
    interests: ['Hiking', 'Cooking', 'Books', 'Live music', 'Coffee shops'],
    goal: 'Long-term relationship',
    eventsAttended: 7,
    connections: 12,
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 'var(--space-12) var(--space-6)' }}>
      <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'center', marginBottom: 'var(--space-8)', flexWrap: 'wrap' }}>
        <img src={user.avatar} alt={user.name} style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-2)' }}>{user.name}</h1>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 500 }}>{user.bio}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Stat label="Events attended" value={user.eventsAttended} />
        <Stat label="Connections" value={user.connections} />
        <Stat label="Looking for" value={user.goal} />
      </div>

      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-3)' }}>Interests</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          {user.interests.map(i => (
            <span
              key={i}
              style={{
                fontSize: 'var(--text-sm)',
                background: 'var(--color-surface-alt)',
                color: 'var(--color-text)',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              {i}
            </span>
          ))}
        </div>
      </section>

      <button
        style={{
          background: 'var(--color-primary)',
          color: 'var(--color-text-inverse)',
          padding: 'var(--space-3) var(--space-6)',
          borderRadius: 'var(--radius-full)',
          fontWeight: 600,
        }}
      >
        Edit profile
      </button>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border-light)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-4)',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{value}</div>
      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 4 }}>
        {label}
      </div>
    </div>
  );
}
