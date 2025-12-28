
import { ParkingSlot, SlotStatus, ParkingLot } from './types';

export const COLORS = {
  primary: '#10B981', // Emerald 500
  secondary: '#F59E0B', // Amber 500
  accent: '#064E3B', // Darker Emerald
  background: '#FFFFFF',
  text: '#111827',
};

export const MOCK_IMAGES = {
  lot1: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80',
  lot2: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80',
  car1: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80', // Porsche
  car2: 'https://images.unsplash.com/photo-1555215695-3004980ad90b?auto=format&fit=crop&w=400&q=80', // BMW
  car3: 'https://images.unsplash.com/photo-1542362567-b05e81799a14?auto=format&fit=crop&w=400&q=80', // Audi
  // Using a clean clipart avatar
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=b6e3f4'
};

const generateSlots = (count: number): ParkingSlot[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `slot-${i}`,
    label: `${String.fromCharCode(65 + Math.floor(i / 10))}${i % 10 + 1}`,
    status: Math.random() > 0.6 ? SlotStatus.OCCUPIED : SlotStatus.AVAILABLE,
    type: i < 3 ? 'PWD' : i > count - 4 ? 'EV' : 'Regular',
    pricePerHour: 50,
  }));
};

export const MOCK_LOTS: ParkingLot[] = [
  {
    id: 'lot-1',
    name: 'Emerald City Plaza',
    location: 'Central Business District',
    totalSlots: 40,
    availableSlots: 18,
    coordinates: { lat: 14.5995, lng: 120.9842 },
    slots: generateSlots(40),
  },
  {
    id: 'lot-2',
    name: 'Sky Harbor Parking',
    location: 'North Airport Link',
    totalSlots: 60,
    availableSlots: 32,
    coordinates: { lat: 14.6091, lng: 121.0223 },
    slots: generateSlots(60),
  },
  {
    id: 'lot-3',
    name: 'Zen Garden Parking',
    location: 'East Residential Hub',
    totalSlots: 30,
    availableSlots: 12,
    coordinates: { lat: 14.6150, lng: 121.0350 },
    slots: generateSlots(30),
  },
];
