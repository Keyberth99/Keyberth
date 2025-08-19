
export enum RoomStatus {
  Available = 'Available',
  Occupied = 'Occupied',
  Cleaning = 'Cleaning',
  OutOfOrder = 'Out of Order',
}

export interface Room {
  id: string;
  number: string;
  type: string;
  status: RoomStatus;
  pricePerNight: number;
  amenities: string[];
}

export interface Reservation {
  id: string;
  guestName: string;
  checkInDate: string;
  checkOutDate: string;
  roomNumber: string;
  roomType: string;
  numberOfGuests: number;
  totalAmount: number;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: string;
  lastRestocked: string;
}

export interface CleaningTask {
  id: string;
  roomId: string;
  roomNumber: string;
  assignedTo: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  notes?: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'Income' | 'Expense';
  category: string;
}

export interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}
