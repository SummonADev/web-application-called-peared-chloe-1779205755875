import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import styles from '@/components/layout/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Heart size={18} fill="currentColor" />
          <span>Peared</span>
          <p>Helping lonely hearts find meaningful connections through real-world experiences.</p>
        </div>
        <div className={styles.links}>
          <div className={styles.col}>
            <h4>Explore</h4>
            <Link to="/events">Events</Link>
            <Link to="/experiences">Experiences</Link>
          </div>
          <div className={styles.col}>
            <h4>Account</h4>
            <Link to="/profile">My Profile</Link>
            <Link to="/messages">Messages</Link>
          </div>
          <div className={styles.col}>
            <h4>Platform</h4>
            <Link to="/vendor">Become a Vendor</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; 2025 Peared. Made with <Heart size={12} fill="currentColor" /> for lonely hearts everywhere.</p>
      </div>
    </footer>
  );
}
