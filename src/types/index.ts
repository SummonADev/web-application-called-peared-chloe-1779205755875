export type Event = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  price: number;
  capacity: number;
  registered: number;
  tags: string[];
  hostName: string;
  hostAvatar: string;
};

export type Experience = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  vendorName: string;
  vendorAvatar: string;
  price: number;
  duration: string;
  location: string;
  image: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  featured: boolean;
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
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
};

export type Notification = {
  id: string;
  type: 'match' | 'event' | 'message' | 'system';
  title: string;
  body: string;
  read: boolean;
  timestamp: string;
};
