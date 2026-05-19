export default function VendorPage() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 'var(--space-12) var(--space-6)' }}>
      <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-3)' }}>Vendor Dashboard</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
        Submit experiences, manage bookings, and connect with participants.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        {[{ l: 'Active experiences', v: 3 }, { l: 'Upcoming bookings', v: 18 }, { l: 'Total revenue', v: '$2,140' }].map(s => (
          <div
            key={s.l}
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border-light)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-5)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{s.v}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginTop: 4 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <button style={{ background: 'var(--color-primary)', color: 'white', padding: 'var(--space-3) var(--space-6)', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
        + Create new experience
      </button>
    </div>
  );
}
