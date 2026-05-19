import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';
import Tag from '@/components/ui/Tag';
import { Event } from '@/types';
import styles from '@/components/events/EventCard.module.css';

type EventCardProps = {
  event: Event;
};

export default function EventCard({ event }: EventCardProps) {
  const spotsLeft = event.capacity - event.registered;
  const percentFull = (event.registered / event.capacity) * 100;

  return (
    <Link to={`/events/${event.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={event.image} alt={event.title} className={styles.image} />
        <div className={styles.priceTag}>
          {event.price === 0 ? 'Free' : `$${event.price}`}
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.tags}>
          {event.tags.slice(0, 3).map((t) => (
            <Tag key={t} label={t} color="primary" />
          ))}
        </div>
        <h3 className={styles.title}>{event.title}</h3>
        <p className={styles.desc}>{event.shortDescription}</p>
        <div className={styles.meta}>
          <span><Calendar size={13} />{event.date}</span>
          <span><MapPin size={13} />{event.location}</span>
        </div>
        <div className={styles.footer}>
          <div className={styles.capacity}>
            <div className={styles.capacityBar}>
              <div className={styles.capacityFill} style={{ width: `${percentFull}%` }} />
            </div>
            <span><Users size={12} />{spotsLeft} spots left</span>
          </div>
          <span className={styles.cta}>View Event →</span>
        </div>
      </div>
    </Link>
  );
}
