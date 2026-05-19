import { Link } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import Tag from '@/components/ui/Tag';
import StarRating from '@/components/ui/StarRating';
import Avatar from '@/components/ui/Avatar';
import { Experience } from '@/types';
import styles from '@/components/experiences/ExperienceCard.module.css';

type ExperienceCardProps = {
  experience: Experience;
};

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <Link to={`/experiences/${experience.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={experience.image} alt={experience.title} className={styles.image} />
        <div className={styles.priceTag}>${experience.price}</div>
      </div>
      <div className={styles.body}>
        <div className={styles.vendor}>
          <Avatar src={experience.vendorAvatar} alt={experience.vendorName} size="sm" />
          <span>{experience.vendorName}</span>
        </div>
        <h3 className={styles.title}>{experience.title}</h3>
        <StarRating rating={experience.rating} reviewCount={experience.reviewCount} />
        <p className={styles.desc}>{experience.shortDescription}</p>
        <div className={styles.meta}>
          <span><Clock size={13} />{experience.duration}</span>
          <span><MapPin size={13} />{experience.location}</span>
        </div>
        <div className={styles.tags}>
          {experience.tags.slice(0, 3).map((t) => (
            <Tag key={t} label={t} color="accent" />
          ))}
        </div>
      </div>
    </Link>
  );
}
