import { Star } from 'lucide-react';
import styles from '@/components/ui/StarRating.module.css';

type StarRatingProps = {
  rating: number;
  max?: number;
  reviewCount?: number;
};

export default function StarRating({ rating, max = 5, reviewCount }: StarRatingProps) {
  return (
    <div className={styles.wrapper}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < Math.round(rating) ? styles.filled : styles.empty}
          fill={i < Math.round(rating) ? 'currentColor' : 'none'}
        />
      ))}
      {reviewCount !== undefined && (
        <span className={styles.count}>({reviewCount})</span>
      )}
    </div>
  );
}
