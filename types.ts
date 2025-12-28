
export enum SlotStatus {
  AVAILABLE = 'AVAILABLE',
  RESERVED = 'RESERVED',
  OCCUPIED = 'OCCUPIED',
  MAINTENANCE = 'MAINTENANCE'
}

export interface ParkingSlot {
  id: string;
  label: string;
  status: SlotStatus;
  type: 'Regular' | 'PWD' | 'EV';
  pricePerHour: number;
}

export interface ParkingLot {
  id: string;
  name: string;
  location: string;
  totalSlots: number;
  availableSlots: number;
  coordinates: { lat: number; lng: number };
  slots: ParkingSlot[];
}

export interface Reservation {
  id: string;
  slotId: string;
  lotId: string;
  userId: string;
  startTime: string;
  endTime?: string;
  totalAmount: number;
  status: 'Active' | 'Completed' | 'Cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  vehiclePlate: string;
  balance: number;
}
