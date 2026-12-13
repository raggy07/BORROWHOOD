export type GearCategory =
  | 'Creator Gear'
  | 'Gaming & Tech'
  | 'Tools & DIY'
  | 'Adventure'
  | 'Events & Parties'
  | 'Sports & Fitness';

export interface GearItem {
  id: string;
  title: string;
  category: GearCategory;
  dailyRate: number;
  retailPrice: number;
  trustScore: number;
  co2Kg: number;
  description: string;
  imageUrl: string;
  imageAlt: string;
  neighborhood: string;
  ownerName: string;
  accessories: string[];
  bookedDates: string[]; // ISO YYYY-MM-DD dates already reserved
  isUserListed?: boolean;
}

export interface HandoverChecklistState {
  verifiedId: boolean;
  timestampedPhotos: boolean;
  accessoryCount: boolean;
  digitalSignOff: boolean;
}

export interface Booking {
  id: string;
  itemId: string;
  itemTitle: string;
  itemCategory: GearCategory;
  itemImageUrl: string;
  dailyRate: number;
  retailPrice: number;
  co2Kg: number;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  days: number;
  totalCost: number;
  savings: number;
  depositAmount: number;
  pickupNote: string;
  status: 'Upcoming' | 'Active' | 'Completed';
  handover: HandoverChecklistState;
  createdAt: string;
}

export interface DemoUser {
  name: string;
  email: string;
  isTemporarySignup?: boolean;
}

