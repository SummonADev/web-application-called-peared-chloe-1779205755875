import { Link } from 'react-router-dom';
import { Home, Frown } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div style={{ maxWidth: '500px', margin: '6rem auto', padding: '2rem', textAlign: 'center' }}>
      <Frown size={72} color="var(--color-text-muted)" style={{ marginBottom: '1.5rem' }} />
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '0.75rem' }}>Page Not Found</h1>
      <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
        Oops! The page you&apos;re looking for doesn&apos;t exist. Maybe you took a wrong turn on your way to a great experience?
      </p>
      <Link to="/">
        <Button><Home size={16} /> Back to Home</Button>
      </Link>
    </div>
  );
}
