import { Outlet, Link, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/events', label: 'Events' },
    { to: '/experiences', label: 'Experiences' },
    { to: '/messages', label: 'Messages' },
    { to: '/profile', label: 'Profile' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          height: 'var(--nav-height)',
          borderBottom: '1px solid var(--color-border)',
          background: 'var(--color-surface)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: 'var(--max-width)',
            margin: '0 auto',
            padding: '0 var(--space-6)',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-6)',
          }}
        >
          <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--color-primary)' }}>
            Peared
          </Link>
          <nav style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  color: location.pathname === link.to ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  fontWeight: location.pathname === link.to ? 600 : 500,
                  fontSize: 'var(--text-sm)',
                  transition: 'color var(--transition-fast)',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--color-border)',
          padding: 'var(--space-8) var(--space-6)',
          textAlign: 'center',
          color: 'var(--color-text-muted)',
          fontSize: 'var(--text-sm)',
          background: 'var(--color-surface)',
        }}
      >
        <p>© 2025 Peared. Find your person, IRL.</p>
      </footer>
    </div>
  );
}
