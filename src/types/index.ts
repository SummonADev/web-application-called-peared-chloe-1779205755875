export interface Event {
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
  category: string;
  hostName: string;
  hostAvatar: string;
}

export interface Experience {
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
  category: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'match' | 'reminder' | 'message' | 'general';
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  avatar: string;
  interests: string[];
  location: string;
  joinedDate: string;
}
