import { useState } from 'react';
import { notifications } from '@/lib/data';

export function useNotifications() {
  const [items] = useState(notifications);
  const unreadCount = items.filter((n) => !n.read).length;
  return { notifications: items, unreadCount };
}
