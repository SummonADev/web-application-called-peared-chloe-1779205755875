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
  featured: boolean;
  category: string;
};

export type Experience = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  vendorName: string;
  vendorAvatar: string;
  image: string;
  price: number;
  duration: string;
  location: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  category: string;
};

export type User = {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  location: string;
  interests: string[];
  eventsAttended: number;
  connectionsCount: number;
  joinedDate: string;
};

export type Message = {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  read: boolean;
};

export type Notification = {
  id: string;
  type: 'match' | 'message' | 'event' | 'system';
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
};
