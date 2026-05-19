import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Bell, MessageCircle, Menu, X, User } from 'lucide-react';
import { useNotifications } from '@/hooks/useNotifications';
import styles from '@/components/layout/Navbar.module.css';
import clsx from 'clsx';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { unreadCount } = useNotifications();

  const navLinks = [
    { to: '/events', label: 'Events' },
    { to: '/experiences', label: 'Experiences' },
    { to: '/messages', label: 'Messages' },
    { to: '/profile', label: 'Profile' },
  ];

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <Heart size={22} fill="currentColor" />
          <span>Peared</span>
        </Link>

        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => clsx(styles.link, isActive && styles.linkActive)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link to="/messages" className={styles.iconBtn}>
            <MessageCircle size={20} />
          </Link>
          <Link to="/profile" className={styles.iconBtn} style={{ position: 'relative' }}>
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className={styles.badge}>{unreadCount}</span>
            )}
          </Link>
          <Link to="/profile" className={styles.avatarBtn}>
            <User size={18} />
          </Link>
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => clsx(styles.mobileLink, isActive && styles.linkActive)}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
