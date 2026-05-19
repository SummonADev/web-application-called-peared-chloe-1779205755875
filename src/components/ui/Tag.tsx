import clsx from 'clsx';
import styles from '@/components/ui/Tag.module.css';

type TagProps = {
  label: string;
  color?: 'default' | 'primary' | 'accent' | 'success';
  size?: 'sm' | 'md';
};

export default function Tag({ label, color = 'default', size = 'sm' }: TagProps) {
  return (
    <span className={clsx(styles.tag, styles[color], styles[size])}>
      {label}
    </span>
  );
}
