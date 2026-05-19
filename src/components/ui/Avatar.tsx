import clsx from 'clsx';
import styles from '@/components/ui/Avatar.module.css';

type AvatarProps = {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
};

export default function Avatar({ src, alt, size = 'md', className }: AvatarProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={clsx(styles.avatar, styles[size], className)}
    />
  );
}
