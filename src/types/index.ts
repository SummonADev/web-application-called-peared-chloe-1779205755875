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
  hostName: string;
};

export type Experience = {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  vendorName: string;
  vendorAvatar: string;
  image: string;
  rating: number;
  reviewCount: number;
  tags: string[];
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

export type Conversation = {
  id: string;
  participants: string[];
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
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

export type Vendor = {
  id: string;
  name: string;
  avatar: string;
  description: string;
  rating: number;
  reviewCount: number;
  experiences: string[];
};
