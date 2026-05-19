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
  category: string;
  featured?: boolean;
  hostName: string;
  hostAvatar: string;
};

export type Experience = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  duration: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  category: string;
  vendorName: string;
  vendorAvatar: string;
};

export type Notification = {
  id: string;
  type: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  read: boolean;
};

export type User = {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  location: string;
  interests: string[];
  joinedAt: string;
};
