export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  interest: 'solar' | 'lighting' | 'both' | 'commercial';
  message: string;
  date: string;
}

export type RoomType = 'living' | 'office' | 'facade' | 'garden';

export interface SimulatorState {
  room: RoomType;
  temperature: number; // 2700 (warm) to 6500 (cool)
  intensity: number;   // 0 to 100
  ecoMode: boolean;
  duskMode: boolean;
}

export interface CalculatorState {
  monthlyBill: number;
  sunlightHours: number;
  roofArea: number;
  lightingUpgrade: boolean;
}
