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
  tags: string[];
  image: string;
  featured: boolean;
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
  rating: number;
  reviewCount: number;
  tags: string[];
  image: string;
  featured: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  interests: string[];
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  read: boolean;
};

export type Notification = {
  id: string;
  type: 'match' | 'message' | 'event' | 'reminder';
  title: string;
  body: string;
  read: boolean;
  timestamp: string;
};
