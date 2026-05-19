export type Event = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  date: string;
  time: string;
  location: string;
  price: number;
  capacity: number;
  registered: number;
  image: string;
  tags: string[];
  category: string;
  featured: boolean;
};

export type Experience = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  image: string;
  vendorName: string;
  vendorAvatar: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  category: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
};

export type Conversation = {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
};

export type User = {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  interests: string[];
  eventsAttended: number;
  connections: number;
};

export type Notification = {
  id: string;
  type: 'match' | 'message' | 'event' | 'reminder';
  title: string;
  body: string;
  read: boolean;
  timestamp: string;
};
