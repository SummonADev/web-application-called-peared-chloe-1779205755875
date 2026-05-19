import clsx from 'clsx';
import styles from '@/components/ui/Badge.module.css';

type BadgeProps = {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
};

export default function Badge({ label, variant = 'primary' }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[variant])}>
      {label}
    </span>
  );
}
