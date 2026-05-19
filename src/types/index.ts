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
  hostName: string;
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
  image: string;
  tags: string[];
  vendorName: string;
  vendorAvatar: string;
  rating: number;
  reviewCount: number;
  category: string;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'match' | 'reminder' | 'message' | 'system';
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
  age: number;
  location: string;
  interests: string[];
  eventsAttended: number;
  connectionsMatched: number;
};
