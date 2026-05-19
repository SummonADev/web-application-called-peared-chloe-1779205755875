export default function AdminPage() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 'var(--space-12) var(--space-6)' }}>
      <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-3)' }}>Admin</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
        Approve vendor applications, review experience submissions, and manage curated events.
      </p>
      <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
        {['Pending vendor: Bloom Floral Studio', 'New experience: "Stargazing Picnic"', 'Reported message in chat #42'].map(item => (
          <div
            key={item}
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border-light)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-4)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 'var(--space-4)',
            }}
          >
            <span style={{ fontSize: 'var(--text-sm)' }}>{item}</span>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <button style={{ background: 'var(--color-success)', color: 'white', padding: '6px 14px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                Approve
              </button>
              <button style={{ background: 'var(--color-surface-alt)', color: 'var(--color-text)', padding: '6px 14px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
