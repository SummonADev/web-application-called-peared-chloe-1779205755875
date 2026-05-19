import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-20) var(--space-6)', textAlign: 'center' }}>
      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-3)' }}>Page not found</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
        Looks like you wandered off the beaten path.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          background: 'var(--color-primary)',
          color: 'white',
          padding: 'var(--space-3) var(--space-6)',
          borderRadius: 'var(--radius-full)',
          fontWeight: 600,
        }}
      >
        Take me home
      </Link>
    </div>
  );
}
