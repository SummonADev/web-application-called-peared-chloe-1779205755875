export type Event = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  date: string;
  location: string;
  price: number;
  capacity: number;
  registered: number;
  image: string;
  tags: string[];
  category: string;
  host: string;
  hostAvatar: string;
};

export type Experience = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  rating: number;
  reviewCount: number;
  image: string;
  tags: string[];
  category: string;
  vendorName: string;
  vendorAvatar: string;
};

export type Notification = {
  id: string;
  title: string;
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
  age: number;
  location: string;
  interests: string[];
};
