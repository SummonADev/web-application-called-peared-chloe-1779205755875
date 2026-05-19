import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Notification } from '@/types';
import { NOTIFICATIONS } from '@/lib/data';

export function useNotifications() {
  const [notifications, setNotifications] = useLocalStorage<Notification[]>('peared_notifications', NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  }

  function markRead(id: string) {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  return { notifications, unreadCount, markAllRead, markRead };
}
