export type Tag = string;

export type EventCategory = 'outdoor' | 'indoor' | 'social' | 'creative' | 'wellness' | 'food' | 'adventure' | 'cultural';

export type Event = {
  id: string;
  title: string;
  image: string;
  date: string;
  time: string;
  location: string;
  shortDescription: string;
  fullDescription: string;
  whatToExpect: string[];
  hostName: string;
  hostBio: string;
  hostAvatar: string;
  schedule: { time: string; activity: string }[];
  capacity: number;
  registered: number;
  price: number;
  tags: Tag[];
  category: EventCategory;
};

export type ExperienceCategory = 'romantic' | 'adventure' | 'culinary' | 'wellness' | 'creative' | 'social';

export type Experience = {
  id: string;
  title: string;
  image: string;
  vendorName: string;
  vendorAvatar: string;
  vendorBio: string;
  price: number;
  rating: number;
  reviewCount: number;
  duration: string;
  location: string;
  shortDescription: string;
  fullDescription: string;
  includes: string[];
  audience: string[];
  tags: Tag[];
  category: ExperienceCategory;
  status: 'approved' | 'pending' | 'rejected';
};

export type User = {
  id: string;
  name: string;
  avatar: string;
  age: number;
  bio: string;
  interests: string[];
  relationshipGoal: string;
  location: string;
  eventsAttended: string[];
  connectionStatus?: 'none' | 'pending' | 'connected';
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
};

export type Conversation = {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  messages: Message[];
  lastRead: string;
};

export type Notification = {
  id: string;
  type: 'connection_request' | 'event_reminder' | 'vendor_approval' | 'message' | 'general';
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
};

export type VendorApplication = {
  id: string;
  businessName: string;
  ownerName: string;
  email: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
};
